import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

/* ── Animated number counter ─────────────────────────────────────────────── */
const Counter = ({ to, suffix = "" }) => {
  const ref   = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = to / 60;
    const timer = setInterval(() => {
      start += step;
      if (start >= to) { setVal(to); clearInterval(timer); return; }
      setVal(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {val}{suffix}
    </span>
  );
};

const stats = [
  { value: 120, suffix: "+", label: "Projects Shipped" },
  { value: 98,  suffix: "%", label: "Client Satisfaction" },
  { value: 14,  suffix: "",  label: "Awards Won" },
  { value: 60,  suffix: "fps", label: "Always" },
];

const StatsStrip = () => (
  <section className="py-24 px-6 border-y border-white/5 my-20">
    <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-0">
      {stats.map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ delay: i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center md:items-start md:border-r md:border-white/5 md:last:border-0 px-0 md:px-12 first:pl-0"
        >
          <p className="font-display font-black text-5xl md:text-6xl tracking-tighter text-white mb-2">
            <Counter to={s.value} suffix={s.suffix} />
          </p>
          <p className="font-mono text-[10px] tracking-[0.35em] text-white/30 uppercase">
            {s.label}
          </p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default StatsStrip;
