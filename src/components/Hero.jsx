import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Scroll-driven transforms on the sticky viewport
  const opacity    = useTransform(scrollYProgress, [0, 0.4],  [1, 0]);
  const scale      = useTransform(scrollYProgress, [0, 0.5],  [1, 1.25]);
  const titleY     = useTransform(scrollYProgress, [0, 0.5],  [0, -80]);
  const subtitleY  = useTransform(scrollYProgress, [0, 0.5],  [0, -40]);

  return (
    <section
      ref={containerRef}
      className="relative h-[280vh]"   /* tall container → long sticky window */
    >
      {/* ── Sticky viewport ── */}
      <motion.div
        style={{ opacity, scale }}
        className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden"
      >
        {/* Background ambient rings */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {[1, 2, 3].map((n) => (
            <motion.div
              key={n}
              animate={{ rotate: n % 2 === 0 ? 360 : -360, scale: [1, 1.04, 1] }}
              transition={{
                rotate: { duration: 30 + n * 15, repeat: Infinity, ease: "linear" },
                scale:  { duration: 6 + n * 2,   repeat: Infinity, ease: "easeInOut" },
              }}
              className="absolute rounded-full border border-white/[0.03]"
              style={{
                width:  `${25 + n * 18}vw`,
                height: `${25 + n * 18}vw`,
              }}
            />
          ))}
        </div>

        {/* ── Glitch Title ── */}
        <motion.div
          style={{ y: titleY }}
          className="relative flex flex-col items-center"
        >
          {/* Base layer — clip reveal */}
          <motion.h1
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
            className="relative text-[18vw] font-display font-black leading-none tracking-tighter text-white uppercase"
          >
            TAKEOFF

            {/* RGB glitch layer 1 — purple */}
            <motion.span
              aria-hidden
              animate={{
                x: [-3, 3, -3],
                clipPath: [
                  "inset(8%  0 85% 0)",
                  "inset(45% 0 25% 0)",
                  "inset(72% 0 8%  0)",
                  "inset(8%  0 85% 0)",
                ],
              }}
              transition={{ duration: 0.18, repeat: Infinity, repeatType: "loop", ease: "linear" }}
              className="absolute inset-0 text-primary opacity-60 mix-blend-screen"
            >
              TAKEOFF
            </motion.span>

            {/* RGB glitch layer 2 — cyan */}
            <motion.span
              aria-hidden
              animate={{
                x: [3, -3, 3],
                clipPath: [
                  "inset(75% 0 5%  0)",
                  "inset(20% 0 55% 0)",
                  "inset(50% 0 30% 0)",
                  "inset(75% 0 5%  0)",
                ],
              }}
              transition={{ duration: 0.22, repeat: Infinity, repeatType: "loop", ease: "linear", delay: 0.05 }}
              className="absolute inset-0 text-accent opacity-50 mix-blend-screen"
            >
              TAKEOFF
            </motion.span>
          </motion.h1>

          {/* Tagline beneath */}
          <motion.p
            style={{ y: subtitleY }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-mono text-[10px] md:text-xs tracking-[0.6em] text-white/30 uppercase"
          >
            // Neural Interface Initiated — Scroll to Enter //
          </motion.p>
        </motion.div>

        {/* Scroll line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-12 flex flex-col items-center gap-3"
        >
          <motion.div
            animate={{ scaleY: [0, 1, 0], y: [0, 20, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-16 bg-gradient-to-b from-primary/60 to-transparent origin-top"
          />
        </motion.div>
      </motion.div>

      {/* ── Off-axis cards that appear during scroll ── */}
      <div className="absolute top-[105vh] left-[8vw] max-w-xs pointer-events-none">
        <motion.div
          initial={{ opacity: 0, x: -60, rotate: -3 }}
          whileInView={{ opacity: 1, x: 0, rotate: -1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="p-8 border-l-2 border-primary/30 bg-white/[0.015] backdrop-blur-sm"
        >
          <span className="font-mono text-[9px] tracking-[0.4em] text-primary/60 block mb-3">
            01 / DISRUPTION
          </span>
          <h2 className="font-display font-black text-3xl tracking-tighter leading-tight mb-4">
            UNCONVENTIONAL<br />LOGIC.
          </h2>
          <p className="text-white/35 font-light text-sm leading-relaxed">
            We don't follow trends. We shatter them. The future isn't built on standard layouts — it's built on raw emotion and cinematic motion.
          </p>
        </motion.div>
      </div>

      <div className="absolute top-[185vh] right-[8vw] max-w-xs text-right pointer-events-none">
        <motion.div
          initial={{ opacity: 0, x: 60, rotate: 3 }}
          whileInView={{ opacity: 1, x: 0, rotate: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="p-8 border-r-2 border-accent/30 bg-white/[0.015] backdrop-blur-sm"
        >
          <span className="font-mono text-[9px] tracking-[0.4em] text-accent/60 block mb-3">
            02 / EVOLUTION
          </span>
          <h2 className="font-display font-black text-3xl tracking-tighter leading-tight mb-4">
            ORGANIC<br />GROWTH.
          </h2>
          <p className="text-white/35 font-light text-sm leading-relaxed">
            Every pixel is alive. Every interaction is a statement. Experience the digital realm as a living, breathing entity that responds to you.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
