import { useRef, useState } from "react";
import { motion } from "framer-motion";

const projects = [
  {
    id: "001",
    title: "NEURAL FABRIC",
    category: "AI Interface",
    year: "2026",
    color: "#aa3bff",
    span: "col-span-1 md:col-span-2",
    src: "https://images.unsplash.com/photo-1639762681057-408e52192e55?q=80&w=2232&auto=format&fit=crop",
  },
  {
    id: "002",
    title: "VOID PROTOCOL",
    category: "Data Visualization",
    year: "2026",
    color: "#00f2ff",
    span: "col-span-1",
    src: "https://images.unsplash.com/photo-1604076913837-52ab5629fde9?q=80&w=1974&auto=format&fit=crop",
  },
  {
    id: "003",
    title: "KINETIC OS",
    category: "Spatial Computing",
    year: "2025",
    color: "#ffffff",
    span: "col-span-1",
    src: "https://images.unsplash.com/photo-1622442366826-de7e5f237ffe?q=80&w=2232&auto=format&fit=crop",
  },
  {
    id: "004",
    title: "PHANTOM WAVE",
    category: "Generative Art",
    year: "2025",
    color: "#aa3bff",
    span: "col-span-1 md:col-span-2",
    src: "https://images.unsplash.com/photo-1578632292335-df3abbb0d586?q=80&w=1974&auto=format&fit=crop",
  },
];

const ProjectCard = ({ project, index }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1.1, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative overflow-hidden cursor-pointer group h-[280px] md:h-[360px] ${project.span}`}
    >
      {/* Image */}
      <motion.img
        src={project.src}
        alt={project.title}
        loading="lazy"
        animate={{ scale: hovered ? 1.07 : 1 }}
        transition={{ duration: 0.85, ease: [0.33, 1, 0.68, 1] }}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Base dim */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Color tint on hover */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0"
        style={{ backgroundColor: project.color + "18" }}
      />

      {/* Corner frame marks */}
      {[
        "top-4 left-4 border-t border-l",
        "top-4 right-4 border-t border-r",
        "bottom-4 left-4 border-b border-l",
        "bottom-4 right-4 border-b border-r",
      ].map((cls, i) => (
        <motion.div
          key={i}
          animate={{
            opacity: hovered ? 1 : 0,
            scale:   hovered ? 1 : 1.6,
          }}
          transition={{ duration: 0.35, delay: i * 0.04 }}
          className={`absolute w-5 h-5 border-white/50 ${cls}`}
        />
      ))}

      {/* Text */}
      <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8">
        <div className="flex justify-between">
          <span className="font-mono text-[9px] tracking-[0.35em] text-white/50">
            SEC // {project.id}
          </span>
          <span className="font-mono text-[9px] tracking-[0.35em] text-white/50">
            {project.year}
          </span>
        </div>

        <div>
          <motion.p
            animate={{ y: hovered ? 0 : 6, opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.35 }}
            className="font-mono text-[9px] tracking-[0.35em] mb-2"
            style={{ color: project.color }}
          >
            {project.category.toUpperCase()}
          </motion.p>
          <h3 className="font-display font-black tracking-tighter leading-none text-white text-3xl md:text-5xl">
            {project.title}
          </h3>
        </div>
      </div>
    </motion.div>
  );
};

const WorkSection = () => (
  <section id="projects" className="py-32 px-6 max-w-7xl mx-auto">
    {/* Header */}
    <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
      <div>
        <p className="font-mono text-[10px] tracking-[0.4em] text-primary mb-3">
          03 // SELECTED_WORK
        </p>
        <h2 className="text-6xl md:text-8xl font-display font-black tracking-tighter leading-none">
          CASE<br />STUDIES
        </h2>
      </div>
      <p className="hidden md:block max-w-xs font-mono text-xs text-white/25 leading-relaxed text-right">
        A curated archive of work that pushed the limits of what's considered possible.
      </p>
    </div>

    {/* Asymmetric grid — 3 cols on desktop, 1 on mobile */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
      {projects.map((project, i) => (
        <ProjectCard key={project.id} project={project} index={i} />
      ))}
    </div>

    {/* View all */}
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="mt-10 flex justify-end"
    >
      <button className="group flex items-center gap-4 font-mono text-[10px] tracking-[0.35em] text-white/30 hover:text-white transition-colors duration-300">
        VIEW_ALL_PROJECTS
        <span className="block w-10 h-px bg-white/15 group-hover:w-20 group-hover:bg-white transition-all duration-500" />
      </button>
    </motion.div>
  </section>
);

export default WorkSection;
