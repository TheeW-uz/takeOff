import { motion, useMotionValue, useSpring } from "framer-motion";
import { useState, useEffect } from "react";

const CustomCursor = () => {
  const [isPointer, setIsPointer] = useState(false);
  const [isHidden,  setIsHidden]  = useState(false);

  const rawX = useMotionValue(-200);
  const rawY = useMotionValue(-200);

  // Outer ring: laggy spring
  const ringX = useSpring(rawX, { stiffness: 80,  damping: 20 });
  const ringY = useSpring(rawY, { stiffness: 80,  damping: 20 });

  // Dot: tight snap
  const dotX  = useSpring(rawX, { stiffness: 800, damping: 35 });
  const dotY  = useSpring(rawY, { stiffness: 800, damping: 35 });

  useEffect(() => {
    const onMove = (e) => { rawX.set(e.clientX); rawY.set(e.clientY); };

    const onOver = (e) => {
      const el = e.target;
      setIsPointer(
        el.tagName === "A" ||
        el.tagName === "BUTTON" ||
        el.tagName === "INPUT" ||
        el.closest("button") ||
        el.closest("a") ||
        el.getAttribute("role") === "button"
      );
    };

    const onLeave  = () => setIsHidden(true);
    const onEnter  = () => setIsHidden(false);

    window.addEventListener("mousemove",    onMove, { passive: true });
    window.addEventListener("mouseover",    onOver);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("mousemove",    onMove);
      window.removeEventListener("mouseover",    onOver);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [rawX, rawY]);

  const size = isPointer ? 52 : 32;

  return (
    <>
      {/* Lagging ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full border border-white/25 mix-blend-difference"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          width:   size,
          height:  size,
          opacity: isHidden ? 0 : 1,
          transition: "width 0.25s ease, height 0.25s ease, opacity 0.15s ease",
        }}
      />
      {/* Instant dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] w-[6px] h-[6px] rounded-full bg-primary"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          scale:   isPointer ? 0 : 1,
          opacity: isHidden  ? 0 : 1,
          transition: "scale 0.2s ease, opacity 0.15s ease",
        }}
      />
    </>
  );
};

export default CustomCursor;
