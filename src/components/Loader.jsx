import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const FULL_TEXT = "INITIALIZING_SYSTEM_TAKEOFF_CORE_2.0.26";

/* Loader renders first, before the 3D Scene is even imported */
const Loader = ({ onComplete }) => {
  const [text, setText]       = useState("");
  const [done, setDone]       = useState(false);
  const [exiting, setExiting] = useState(false);

  /* Typewriter effect */
  useEffect(() => {
    let i = 0;
    const iv = setInterval(() => {
      i++;
      setText(FULL_TEXT.slice(0, i));
      if (i >= FULL_TEXT.length) {
        clearInterval(iv);
        setDone(true);
        // Short pause then exit
        setTimeout(() => setExiting(true), 800);
        setTimeout(() => onComplete(), 1800);
      }
    }, 45);
    return () => clearInterval(iv);
  }, [onComplete]);

  return (
    <motion.div
      animate={exiting ? { opacity: 0, y: -20 } : { opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[10000] bg-[#020205] flex flex-col items-center justify-center overflow-hidden select-none"
    >
      {/* Ambient pulse */}
      <motion.div
        animate={{ opacity: [0.05, 0.18, 0.05], scale: [1, 1.05, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 bg-primary/10 blur-3xl pointer-events-none"
      />

      {/* Outer orbit ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="w-52 h-52 rounded-full border border-primary/15 mb-10 relative flex-shrink-0"
      >
        {/* Inner counter-orbit */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
          className="absolute inset-6 rounded-full border border-accent/10"
        />
        {/* Centre dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-2 h-2 rounded-full bg-primary"
          />
        </div>
        {/* Orbit tick */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-primary/60" />
      </motion.div>

      {/* Typewriter text */}
      <div className="font-mono text-[11px] tracking-[0.3em] text-primary/80 h-5">
        {text}
        <motion.span
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 0.6, repeat: Infinity }}
        >
          _
        </motion.span>
      </div>

      {/* Done tick */}
      {done && (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 font-mono text-[9px] tracking-[0.5em] text-green-400/50"
        >
          READY
        </motion.p>
      )}

      {/* Letterbox bars */}
      <div className="absolute top-0 inset-x-0 h-[7vh] bg-[#020205]" />
      <div className="absolute bottom-0 inset-x-0 h-[7vh] bg-[#020205]" />
    </motion.div>
  );
};

export default Loader;
