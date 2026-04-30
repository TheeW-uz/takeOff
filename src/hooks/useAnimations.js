import { useRef, useCallback } from "react";
import { useMotionValue, useSpring, useTransform } from "framer-motion";

/**
 * useMagnet - Physics-based magnetic hover effect
 * Returns motion values (x, y) that pull toward the cursor
 * and spring-snap back on mouse leave.
 */
export const useMagnet = (strength = 0.4) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { damping: 12, stiffness: 150 });
  const springY = useSpring(y, { damping: 12, stiffness: 150 });

  const handleMouseMove = useCallback((e) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return;
    const cx = bounds.left + bounds.width / 2;
    const cy = bounds.top + bounds.height / 2;
    x.set((e.clientX - cx) * strength);
    y.set((e.clientY - cy) * strength);
  }, [x, y, strength]);

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return { ref, x: springX, y: springY, handleMouseMove, handleMouseLeave };
};

/**
 * useParallaxLayer - Returns a y transform tied to scroll progress.
 * Pass a scrollYProgress MotionValue and a speed multiplier.
 */
export const useParallaxLayer = (scrollYProgress, speed = 1) => {
  return useTransform(scrollYProgress, [0, 1], [0, speed * 300]);
};
