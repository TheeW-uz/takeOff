import { useEffect, useRef } from "react";
import Lenis from "lenis";

/**
 * SmoothScroll — wraps children in a Lenis instance.
 * Uses lerp (linear interpolation) mode which is the most stable in Lenis 1.x.
 * Optimized for better FPS.
 */
const SmoothScroll = ({ children }) => {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.12,             // Slightly faster for better FPS
      wheelMultiplier: 0.8,
      touchMultiplier: 1.5,
      smoothWheel: true,
      syncTouch: false,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
};

export default SmoothScroll;
