import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const NAV_LINKS = ["ARCHIVE", "VOID", "CORE", "CONTACT"];

const Navbar = () => {
  const [time, setTime] = useState(new Date());
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const clock = setInterval(() => setTime(new Date()), 1000);
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { clearInterval(clock); window.removeEventListener("scroll", onScroll); };
  }, []);

  const hh = String(time.getHours()).padStart(2, "0");
  const mm = String(time.getMinutes()).padStart(2, "0");
  const ss = String(time.getSeconds()).padStart(2, "0");

  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2, duration: 1 }}
      className="fixed inset-0 pointer-events-none z-[1000] p-6 md:p-8 flex flex-col justify-between"
    >
      {/* ── Top bar ── */}
      <div className="flex justify-between items-start pointer-events-auto">
        {/* Logo */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-[6px] h-[6px] bg-primary rounded-full"
            />
            <span className="font-display font-black text-xl tracking-tighter text-white">
              TAKEOFF<span className="text-primary">.</span>SYS
            </span>
          </div>
          <span className="font-mono text-[9px] tracking-[0.25em] text-white/25 ml-[14px]">
            STATUS: OPERATIONAL // v2.0.26
          </span>
        </div>

        {/* Live clock + coords */}
        <div className="flex flex-col items-end gap-1">
          <span className="font-mono text-xs text-white/50 tabular-nums">
            {hh}:{mm}:<motion.span
              key={ss}
              initial={{ opacity: 0.3 }}
              animate={{ opacity: 1 }}
              className="text-primary"
            >
              {ss}
            </motion.span>
          </span>
          <span className="font-mono text-[9px] tracking-[0.2em] text-white/20">
            41.2995° N // 69.2401° E
          </span>
        </div>
      </div>

      {/* ── Left side vertical links ── */}
      <div className="absolute left-6 md:left-8 top-1/2 -translate-y-1/2 flex flex-col gap-10 pointer-events-auto hidden md:flex">
        {NAV_LINKS.map((item) => (
          <motion.a
            key={item}
            href={`#${item.toLowerCase()}`}
            whileHover={{ x: 6, color: "#aa3bff" }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="font-mono text-[9px] tracking-[0.45em] text-white/25 hover:text-primary transition-colors"
            style={{ writingMode: "vertical-lr", transform: "rotate(180deg)" }}
          >
            {item}
          </motion.a>
        ))}
      </div>

      {/* ── Bottom bar ── */}
      <div className="flex justify-between items-end pointer-events-auto">
        {/* CTA */}
        <motion.button
          whileHover={{ x: 8 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="group flex flex-col gap-1"
        >
          <span className="font-mono text-[10px] tracking-[0.4em] text-white/30 group-hover:text-primary transition-colors duration-300">
            INITIATE
          </span>
          <motion.div
            className="h-px bg-white/15 group-hover:bg-primary transition-colors duration-300"
            initial={{ width: 40 }}
            whileHover={{ width: 96 }}
          />
        </motion.button>

        {/* Tagline */}
        <p className="hidden md:block max-w-[180px] text-right font-mono text-[9px] text-white/15 leading-relaxed">
          THE FUTURE IS NOT A DESTINATION — IT IS A CONTINUOUS DISRUPTION OF THE PRESENT.
        </p>

        {/* Scroll indicator */}
        <div className="flex flex-col items-center gap-2">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-10 bg-gradient-to-b from-transparent via-white/20 to-transparent"
          />
          <span className="font-mono text-[8px] tracking-[0.4em] text-white/20 rotate-90 origin-center">
            SCROLL
          </span>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
