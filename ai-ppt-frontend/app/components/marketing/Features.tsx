"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { 
  Sparkles, LayoutTemplate, Wand2, 
  Images, Presentation, Download, ArrowUpRight 
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "AI Content Generation",
    desc: "Generate complete cinematic presentations from a single topic instantly.",
    className: "md:col-span-2", // Bento Grid: Yeh card bada dikhega
  },
  {
    icon: LayoutTemplate,
    title: "Premium Layouts",
    desc: "Modern, minimal, and cinematic designs.",
    className: "md:col-span-1",
  },
  {
    icon: Wand2,
    title: "Smart Design",
    desc: "Adaptive typography and intelligent balancing.",
    className: "md:col-span-1",
  },
  {
    icon: Images,
    title: "AI Visual Storytelling",
    desc: "Dramatic cinematic visuals tailored to your topic.",
    className: "md:col-span-2",
  },
  {
    icon: Presentation,
    title: "Real-Time Editing",
    desc: "Canva-style presentation controls.",
    className: "md:col-span-1",
  },
  {
    icon: Download,
    title: "Export Anywhere",
    desc: "Export to PDF, PPTX, and shareable links.",
    className: "md:col-span-1",
  },
];

// --- Spotlight Card Component ---
function FeatureCard({ feature, index }: { feature: typeof features[0], index: number }) {
  let mouseX = useMotionValue(0);
  let mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    let { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-zinc-900/50 p-10 transition-all duration-500 hover:border-blue-500/50 ${feature.className}`}
    >
      {/* ✨ Spotlight Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[2.5rem] opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(59, 130, 246, 0.15),
              transparent 80%
            )
          `,
        }}
      />

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex justify-between items-start mb-8">
            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                <feature.icon size={28} className="text-blue-400" />
            </div>
            <ArrowUpRight size={20} className="text-zinc-600 group-hover:text-blue-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
        </div>

        <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">
          {feature.title}
        </h3>
        
        <p className="text-zinc-400 leading-relaxed text-sm md:text-base">
          {feature.desc}
        </p>

        {/* Decorative corner element */}
        <div className="mt-auto pt-8 flex items-center gap-2">
            <div className="h-[1px] w-8 bg-blue-500/30 group-hover:w-16 transition-all duration-500" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-600 group-hover:text-blue-400 transition-colors">Premium</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Features() {
  return (
    <section className="relative py-32 px-6 bg-[#050505] overflow-hidden">
      
      {/* 🌌 Atmospheric Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* HEADER */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6"
          >
            <Sparkles size={14} /> Features
          </motion.div>
          
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-8">
            Engineered for <br/> <span className="bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent italic">Perfection.</span>
          </h2>
          
          <p className="text-zinc-500 text-xl max-w-2xl mx-auto font-medium">
            Everything you need to create world-class presentations 
            driven by high-performance AI.
          </p>
        </div>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}