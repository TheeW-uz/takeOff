import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useMagnet } from "../hooks/useAnimations";

/* ── Terminal line with staggered reveal ─────────────────────────────────── */
const TerminalLine = ({ children, delay = 0, color = "text-white/35" }) => (
  <motion.div
    initial={{ opacity: 0, x: -12 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay }}
    className={`font-mono text-xs ${color} leading-relaxed`}
  >
    {children}
  </motion.div>
);

/* ── Physics-magnetic button ─────────────────────────────────────────────── */
const MagneticBtn = ({ children, onClick }) => {
  const { ref, x, y, handleMouseMove, handleMouseLeave } = useMagnet(0.45);

  return (
    <motion.button
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className="group relative px-10 py-4 overflow-hidden border border-white/10 hover:border-primary/60 transition-colors duration-300 font-mono text-xs tracking-[0.4em] text-white/70 hover:text-black"
    >
      {/* Wipe fill */}
      <motion.div
        className="absolute inset-0 bg-primary"
        initial={{ x: "-101%" }}
        whileHover={{ x: 0 }}
        transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
      />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

/* ── Animated input field ────────────────────────────────────────────────── */
const Field = ({ id, label, type = "text", placeholder, delay }) => {
  const [focused, setFocused] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <label className="block font-mono text-[10px] tracking-[0.45em] text-white/25 mb-2">
        <span className="text-primary/50">$</span> {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full bg-transparent border-b border-white/8 py-3 font-mono text-sm text-white placeholder:text-white/15 focus:outline-none transition-colors duration-300"
        />
        {/* Animated focus underline */}
        <motion.div
          className="absolute bottom-0 left-0 h-px bg-primary"
          animate={{ scaleX: focused ? 1 : 0, originX: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ right: 0 }}
        />
      </div>
    </motion.div>
  );
};

/* ── Main section ────────────────────────────────────────────────────────── */
const ContactSection = () => {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="py-40 px-6 max-w-5xl mx-auto">

      {/* Section label */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="font-mono text-[10px] tracking-[0.5em] text-primary mb-16"
      >
        05 // INITIATE_CONTACT
      </motion.p>

      {/* Heading */}
      <div className="overflow-hidden mb-20">
        <motion.h2
          initial={{ y: "100%" }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-[min(15vw,100px)] font-display font-black tracking-tighter leading-none"
        >
          LET'S BUILD<br />
          <span className="text-primary italic">SOMETHING.</span>
        </motion.h2>
      </div>

      {/* Terminal frame */}
      <div className="border border-white/6 bg-white/[0.018] relative">

        {/* Macintosh-style title bar */}
        <div className="flex items-center gap-2 px-5 py-3 border-b border-white/6">
          <div className="w-3 h-3 rounded-full bg-white/20" />
          <div className="w-3 h-3 rounded-full bg-white/20" />
          <div className="w-3 h-3 rounded-full bg-white/20" />
          <span className="ml-3 font-mono text-[9px] text-white/15 tracking-[0.3em] uppercase">
            takeoff_system — contact_module_v2
          </span>
        </div>

        <div className="p-8 md:p-12">
          {/* Boot log */}
          <div className="space-y-[6px] mb-10">
            <TerminalLine delay={0.05}>
              <span className="text-white/20">$</span>{" "}
              <span className="text-green-400/60">takeoff</span>{" "}
              --init contact_sequence --secure
            </TerminalLine>
            <TerminalLine delay={0.25} color="text-green-400/50">
              ✓ AES-256 tunnel established
            </TerminalLine>
            <TerminalLine delay={0.45} color="text-primary/50">
              → Awaiting transmission...
            </TerminalLine>
          </div>

          {!sent ? (
            <div className="space-y-8">
              <Field id="name"    label="IDENTIFY_YOURSELF"   placeholder="Jane Doe"           delay={0.15} />
              <Field id="project" label="DESCRIBE_THE_MISSION" placeholder="Something insane…"  delay={0.25} />
              <Field id="email"   label="RETURN_CHANNEL"       type="email" placeholder="you@domain.io" delay={0.35} />

              <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <span className="font-mono text-[9px] text-white/15 tracking-[0.25em]">
                  ENCRYPTION: ACTIVE // SECURE CHANNEL OPEN
                </span>
                <MagneticBtn onClick={() => setSent(true)}>
                  TRANSMIT_
                </MagneticBtn>
              </div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="py-16 flex flex-col items-center text-center"
            >
              <motion.div
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="font-mono text-xs text-green-400/60 tracking-[0.4em] mb-4"
              >
                ✓ TRANSMISSION_SUCCESSFUL
              </motion.div>
              <p className="font-display font-black text-4xl md:text-5xl text-white tracking-tighter">
                WE'LL BE IN TOUCH.
              </p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-32 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <motion.div
              animate={{ opacity: [1, 0.2, 1] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="w-[6px] h-[6px] bg-primary rounded-full"
            />
            <span className="font-display font-black text-xl tracking-tighter">TAKEOFF.SYS</span>
          </div>
          <p className="font-mono text-[9px] text-white/20 tracking-[0.3em]">
            DIGITAL EXPERIENCES // EST. 2026
          </p>
        </div>

        <p className="font-mono text-[9px] text-white/12 max-w-xs text-right leading-loose tracking-widest">
          END_TRANSMISSION // 2026<br />
          ALL SYSTEMS OPERATIONAL
        </p>
      </footer>
    </section>
  );
};

export default ContactSection;
