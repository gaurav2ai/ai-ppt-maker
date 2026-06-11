"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, Play } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import HeroPreview from "./HeroPreview";

// --- ULTRA PREMIUM TYPEWRITER COMPONENT ---
const Typewriter = ({ words }: { words: string[] }) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  // Typing logic
  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 2000); // Pause at end
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(
      () => {
        setSubIndex((prev) => prev + (reverse ? -1 : 1));
      },
      reverse ? 40 : 80,
    ); // Fast delete, steady type

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, words]);

  return (
    <span className="relative inline-block">
      <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent italic px-1">
        {words[index].substring(0, subIndex)}
      </span>
      {/* Blinking Cursor with Glow */}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
        className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-[3px] h-[70%] bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,1)]"
      />
    </span>
  );
};

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-32 bg-[#050505]">
      {/* Background elements (Orbs, Grids etc - same as before) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-gradient-to-b from-indigo-500/10 via-transparent to-transparent blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.15] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]">
        <div className="h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center min-h-[90vh]">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* PREMIUM BADGE */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-md mb-8 group cursor-default">
            <div className="relative">
              <Sparkles
                size={14}
                className="text-blue-400 group-hover:rotate-12 transition-transform"
              />
              <div className="absolute inset-0 blur-sm bg-blue-400/50 animate-pulse" />
            </div>
            <span className="text-[12px] font-medium tracking-wide text-zinc-400 uppercase">
              The Future of Storytelling is AI
            </span>
          </div>

          {/* HEADLINE WITH TYPEWRITER */}
          {/* HEADLINE WITH TYPEWRITER */}
          <h1 className="text-5xl md:text-[80px] font-black leading-[1.1] md:leading-[0.9] tracking-tightest">
            <span className="text-white">Create </span>
            <br />
            {/* Is container ko flex aur whitespace-nowrap rakha hai taaki text ek hi line mein rahe */}
            <div className="h-[1.2em] flex items-center overflow-visible">
              <span className="whitespace-nowrap inline-block">
                <Typewriter
                  words={["Cinematic AI", "Stunning Visuals", "Hyper-Modern"]}
                />
              </span>
            </div>
            <span className="text-white">Presentations</span>
          </h1>

          <p className="mt-8 text-xl text-zinc-400 leading-relaxed max-w-xl font-medium">
            Maker AI transforms your raw ideas into{" "}
            <span className="text-white">visual masterpieces</span>. No
            templates, just pure intelligence.
          </p>

          {/* ACTION BUTTONS */}
          <div className="mt-12 flex flex-wrap items-center gap-6">
            <Link
              href="/sign-up"
              className="group relative flex items-center gap-3 bg-white text-black px-8 py-4.5 rounded-[1.25rem] font-bold overflow-hidden transition-all hover:scale-[1.02] active:scale-95"
            >
              {/* Button Shine Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              <span className="relative z-10">Start Creating Free</span>
              <ArrowRight
                size={18}
                className="relative z-10 group-hover:translate-x-1 transition-transform"
              />
            </Link>

            <button className="group flex items-center gap-4 text-zinc-400 hover:text-white transition-all">
              <div className="w-14 h-14 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl flex items-center justify-center group-hover:bg-indigo-500 group-hover:text-white transition-all duration-500 shadow-xl">
                <Play size={18} fill="currentColor" />
              </div>
              <span className="text-sm font-bold tracking-widest uppercase">
                Watch Demo
              </span>
            </button>
          </div>

          {/* STATS */}
          <div className="mt-20 grid grid-cols-3 gap-8 border-t border-white/5 pt-10">
            {[
              { value: "50K+", label: "Slides Created" },
              { value: "4.9/5", label: "Rating" },
              { value: "10x", label: "Faster" },
            ].map((item) => (
              <div key={item.label}>
                <h3 className="text-3xl font-black text-white tracking-tighter">
                  {item.value}
                </h3>
                <p className="text-[11px] uppercase font-bold tracking-widest text-zinc-500 mt-1">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT PREVIEW */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-indigo-500/20 blur-[120px] rounded-full" />
          <div className="relative transform hover:rotate-2 transition-transform duration-1000">
            <HeroPreview />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
