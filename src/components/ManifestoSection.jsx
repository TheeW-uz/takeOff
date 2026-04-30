import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const LINES = [
  "WE REFUSE TO BUILD WHAT HAS ALREADY BEEN BUILT.",
  "EVERY PIXEL IS A DECISION. EVERY FRAME IS A STATEMENT.",
  "THE INTERFACE IS NOT THE PRODUCT. THE EMOTION IS.",
  "DESIGN IS NOT DECORATION. IT IS THE ARCHITECTURE OF FEELING.",
  "SPEED IS A FEATURE. STILLNESS IS A BUG.",
  "WE EXIST AT THE INTERSECTION OF CODE AND CINEMA.",
];

/**
 * Each line is its own isolated component so hooks
 * are called at the top level of a component — never inside a loop.
 */
const ManifestoLine = ({ line, index, scrollYProgress }) => {
  const n = LINES.length;
  const start = index / n;
  const end   = Math.min((index + 1.5) / n, 1);

  const x = useTransform(
    scrollYProgress,
    [start, end],
    [index % 2 === 0 ? -80 : 80, 0]
  );
  const opacity = useTransform(scrollYProgress, [start, end * 0.8], [0, 1]);

  return (
    <motion.div
      style={{ x, opacity }}
      className="overflow-hidden border-b border-white/5 py-6"
    >
      <p
        className={`font-display font-black tracking-tighter leading-tight ${
          index % 3 === 0
            ? "text-3xl md:text-5xl text-white"
            : index % 3 === 1
            ? "text-2xl md:text-4xl text-white/35"
            : "text-xl  md:text-3xl text-primary/55"
        }`}
      >
        {line}
      </p>
    </motion.div>
  );
};

const ManifestoSection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  return (
    <section ref={containerRef} className="py-40 px-8 max-w-6xl mx-auto">
      <motion.p
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="font-mono text-[10px] tracking-[0.5em] text-primary uppercase mb-20"
      >
        04 // MANIFESTO
      </motion.p>

      <div className="space-y-2">
        {LINES.map((line, i) => (
          <ManifestoLine
            key={i}
            line={line}
            index={i}
            scrollYProgress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
};

export default ManifestoSection;
