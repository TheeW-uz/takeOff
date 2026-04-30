import { motion } from "framer-motion";

const WORDS = [
  "DISRUPTION", "//", "VELOCITY", "//", "ENTROPY", "//",
  "RESONANCE", "//", "KINETIC", "//", "HYPER-REAL", "//",
  "ANOMALY", "//", "SIGNAL", "//", "FRACTURE", "//",
  "VOID", "//", "NEURAL", "//", "PULSE", "//",
];

/**
 * MarqueeTicker — infinite bi-directional marquee.
 * Row 1 scrolls left, Row 2 scrolls right, creating cinematic tension.
 */
const MarqueeTicker = () => {
  const track = [...WORDS, ...WORDS];

  return (
    <div className="relative py-8 overflow-hidden border-y border-white/5 my-32">
      {/* Row 1 — Left */}
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 30, ease: "linear", repeat: Infinity }}
        className="flex gap-12 whitespace-nowrap mb-4"
      >
        {track.map((word, i) => (
          <span
            key={i}
            className={`font-display font-black text-4xl tracking-tighter uppercase ${
              word === "//" ? "text-primary/40" : "text-white/10"
            }`}
          >
            {word}
          </span>
        ))}
      </motion.div>

      {/* Row 2 — Right */}
      <motion.div
        animate={{ x: ["-50%", "0%"] }}
        transition={{ duration: 30, ease: "linear", repeat: Infinity }}
        className="flex gap-12 whitespace-nowrap"
      >
        {track.map((word, i) => (
          <span
            key={i}
            className={`font-display font-black text-4xl tracking-tighter uppercase ${
              word === "//" ? "text-accent/30" : "text-white/5"
            }`}
          >
            {word}
          </span>
        ))}
      </motion.div>

      {/* Fade edges */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#020205] to-transparent pointer-events-none z-10" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#020205] to-transparent pointer-events-none z-10" />
    </div>
  );
};

export default MarqueeTicker;
