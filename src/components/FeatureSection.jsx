import { motion, useInView } from "framer-motion";
import { useRef } from "react";


const pillars = [
  {
    id: "01",
    title: "SYNAPSE",
    sub: "Real-time neural rendering",
    body: "We treat interfaces as living nervous systems — every micro-interaction fires with intent, feeding back into a coherent whole that learns from touch.",
    accent: "#aa3bff",
  },
  {
    id: "02",
    title: "RESONANCE",
    sub: "Physics that feel alive",
    body: "Spring constants, damping curves, and inertia are tuned by ear, not by defaults. The result is motion that your body understands before your mind does.",
    accent: "#00f2ff",
  },
  {
    id: "03",
    title: "ENTROPY",
    sub: "Order from chaos",
    body: "The most compelling digital experiences borrow from natural systems — noise fields, fluid dynamics, turbulence — then constrain them into beauty.",
    accent: "#ffffff",
  },
];

/* ── Single pillar — large asymmetric layout ─────────────────────────────── */
const Pillar = ({ item, index }) => {
  const ref   = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.6 }}
      className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} gap-12 md:gap-24 items-start py-24 border-b border-white/5`}
    >
      {/* Number + accent bar */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={inView ? { scaleY: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="flex-shrink-0 flex flex-col items-center gap-4 pt-2 origin-top"
      >
        <span className="font-mono text-[10px] tracking-[0.4em] text-white/20">
          {item.id}
        </span>
        <div
          className="w-px flex-1 min-h-[120px]"
          style={{ background: `linear-gradient(to bottom, ${item.accent}, transparent)` }}
        />
      </motion.div>

      {/* Text block */}
      <div className="flex-1">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-mono text-[10px] tracking-[0.4em] mb-4"
          style={{ color: item.accent + "99" }}
        >
          {item.sub.toUpperCase()}
        </motion.p>

        <div className="overflow-hidden mb-8">
          <motion.h3
            initial={{ y: "100%" }}
            animate={inView ? { y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-black text-5xl md:text-7xl tracking-tighter leading-none text-white"
          >
            {item.title}
          </motion.h3>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="font-light text-white/40 leading-relaxed max-w-md text-lg"
        >
          {item.body}
        </motion.p>
      </div>

      {/* Abstract accent shape — right side */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
        animate={inView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
        transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="hidden md:flex flex-shrink-0 w-48 h-48 items-center justify-center"
      >
        <div
          className="w-32 h-32 rounded-full"
          style={{
            background: `radial-gradient(circle at 40% 40%, ${item.accent}33, transparent 70%)`,
            boxShadow: `0 0 60px ${item.accent}22`,
            border: `1px solid ${item.accent}22`,
          }}
        />
      </motion.div>
    </motion.div>
  );
};

const FeatureSection = () => {
  return (
    <section id="services" className="py-20 px-6 max-w-6xl mx-auto">
      <motion.p
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="font-mono text-[10px] tracking-[0.5em] text-primary mb-20"
      >
        02 // CORE_ARCHITECTURE
      </motion.p>

      {pillars.map((item, i) => (
        <Pillar key={item.id} item={item} index={i} />
      ))}
    </section>
  );
};

export default FeatureSection;
