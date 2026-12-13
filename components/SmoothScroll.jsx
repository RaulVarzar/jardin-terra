"use client";
import { ReactLenis } from "lenis/react";

function SmoothScroll({ children }) {
  return (
    <ReactLenis
      root
      options={{
        duration: 1.5,
        smoothTouch: true,
        wheelMultiplier: 0.7,
        syncTouch: true,
        syncTouchLerp: 0.075,
        touchMultiplier: 1.5,
        // easing: (t) => 1 - Math.pow(1 - t, 5),
        easing: (t) => 1 - Math.pow(1 - t, 4),
      }}
    >
      {children}
    </ReactLenis>
  );
}

export default SmoothScroll;
