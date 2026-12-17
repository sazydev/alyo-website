"use client";

import { useEffect } from "react";

// Time to peak speed for a single notch. Subsequent notches retain the velocity.
const RESPONSE_MS = 88;
const WHEEL_DISTANCE_SCALE = 0.8;
const GESTURE_GAP_MS = 120;

function keepNativeScroll(event: WheelEvent) {
  if (
    !event.cancelable || event.defaultPrevented || !event.deltaY ||
    Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
    event.ctrlKey || event.metaKey || event.altKey || event.shiftKey
  ) return true;

  // The mobile menu locks body scrolling while its own panel stays scrollable.
  if (getComputedStyle(document.body).overflowY === "hidden" ||
      getComputedStyle(document.documentElement).overflowY === "hidden") return true;

  for (const element of event.composedPath()) {
    if (element === document.body) break;
    if (!(element instanceof HTMLElement)) continue;
    if (element.isContentEditable || element.matches("dialog, select, input[type=number]")) return true;
    if (element.scrollHeight > element.clientHeight &&
        /^(auto|scroll|overlay)$/.test(getComputedStyle(element).overflowY)) return true;
  }
  return false;
}

function wheelPixels(event: WheelEvent) {
  if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) return event.deltaY * window.innerHeight;
  if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) {
    const lineHeight = Number.parseFloat(getComputedStyle(document.body).lineHeight);
    return event.deltaY * (Number.isFinite(lineHeight) ? lineHeight : 16) * WHEEL_DISTANCE_SCALE;
  }
  return event.deltaY * WHEEL_DISTANCE_SCALE;
}

function clampToPage(position: number) {
  const page = document.documentElement;
  return Math.max(0, Math.min(position, page.scrollHeight - page.clientHeight));
}

export function WheelScroll() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let position = 0;
    let target = 0;
    let velocity = 0;
    let previousTime = 0;
    let nativeGestureUntil = 0;

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    }

    function animate(time: number) {
      // An anchor, focus change or scrollbar drag may have moved the viewport.
      if (Math.abs(window.scrollY - position) > 1) {
        stop();
        return;
      }

      // Exact critically damped spring step, independent of the refresh rate.
      // Limit catch-up after a slow frame to avoid jumping a whole section.
      const elapsed = Math.min(50, Math.max(0, time - previousTime));
      previousTime = time;
      const decay = Math.exp(-elapsed / RESPONSE_MS);
      const offset = position - target;
      const slope = velocity + offset / RESPONSE_MS;
      position = target + (offset + slope * elapsed) * decay;
      velocity = (velocity - slope * elapsed / RESPONSE_MS) * decay;

      const finished = Math.abs(target - position) < 0.5;
      if (finished) position = target;
      window.scrollTo({ top: position, behavior: "instant" });
      frame = finished ? 0 : requestAnimationFrame(animate);
    }

    function onWheel(event: WheelEvent) {
      // Fine pixel gestures already have inertia. Keep the whole gesture native,
      // even when a trackpad accelerates to larger deltas in the middle.
      if (!frame && event.deltaMode === WheelEvent.DOM_DELTA_PIXEL &&
          (Math.abs(event.deltaY) < 24 || event.timeStamp < nativeGestureUntil)) {
        nativeGestureUntil = event.timeStamp + GESTURE_GAP_MS;
        return;
      }

      if (keepNativeScroll(event)) {
        stop();
        return;
      }

      const delta = wheelPixels(event);
      const current = window.scrollY;
      if (frame && Math.abs(current - position) > 1) stop();
      if (!frame || delta * (target - position) < 0) {
        target = current;
        position = current;
        velocity = 0;
      }
      target = clampToPage(target + delta);
      if (target === current && Math.abs(position - target) < 0.5) {
        stop();
        return;
      }

      event.preventDefault();
      if (!frame) {
        // Interrupt an in-progress native smooth anchor before the first frame.
        window.scrollTo({ top: current, behavior: "instant" });
        previousTime = performance.now();
        frame = requestAnimationFrame(animate);
      }
    }

    function syncPreference() {
      stop();
      window.removeEventListener("wheel", onWheel);
      if (!reduceMotion.matches) window.addEventListener("wheel", onWheel, { passive: false });
    }

    syncPreference();
    reduceMotion.addEventListener("change", syncPreference);
    const interrupts = ["pointerdown", "touchstart", "keydown", "click", "hashchange", "popstate", "pagehide"];
    for (const type of interrupts) window.addEventListener(type, stop, { capture: true, passive: true });

    return () => {
      stop();
      window.removeEventListener("wheel", onWheel);
      reduceMotion.removeEventListener("change", syncPreference);
      for (const type of interrupts) window.removeEventListener(type, stop, true);
    };
  }, []);

  return null;
}
