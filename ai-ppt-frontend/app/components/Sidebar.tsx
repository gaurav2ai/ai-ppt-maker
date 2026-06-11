"use client";

import {
  Layout,
  Type,
  Image as ImageIcon,
  Layers,
  Palette,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Box,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Props = {
  activePanel: "layout" | "text" | "image" | "slides" | "theme" | "animation";
  setActivePanel: (value: any) => void;
  collapsed: boolean;
  setCollapsed: (value: boolean) => void;
};

export default function Sidebar({ activePanel, setActivePanel, collapsed, setCollapsed }: Props) {
  const menu = [
    { icon: Layout, label: "Layout", value: "layout" },
    { icon: Type, label: "Content", value: "text" },
    { icon: ImageIcon, label: "Media", value: "image" },
    { icon: Layers, label: "Slides", value: "slides" },
    { icon: Palette, label: "Theme", value: "theme" },
  ];

  return (
    <motion.aside
      layout
      initial={false}
      animate={{ width: collapsed ? 88 : 260 }}
      transition={{ type: "spring", stiffness: 220, damping: 28 }}
      className="relative z-50 h-[calc(100vh-24px)] my-3 ml-3 rounded-[36px] border border-white/10 bg-[#070708]/60 backdrop-blur-[48px] shadow-[24px_0_80px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden"
    >
      {/* 1. STUDIO HEADER - Fixed Overlap Logic */}
      <div className={`
        relative px-6 flex flex-col items-center border-b border-white/[0.06] transition-all duration-300
        ${collapsed ? "h-36 justify-center gap-5" : "h-24 flex-row justify-between"}
      `}>
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="relative shrink-0">
            <div className="absolute -inset-1.5 bg-cyan-500/25 blur-xl rounded-full animate-pulse" />
            <div className="relative w-11 h-11 rounded-[16px] bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center border border-white/20 shadow-lg">
              <Sparkles size={19} className="text-white" />
            </div>
          </div>
          
          <AnimatePresence mode="popLayout">
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="flex flex-col"
              >
                <span className="text-sm font-black tracking-tight text-white uppercase leading-none">Maker AI</span>
                <span className="text-[9px] text-cyan-400 font-bold tracking-[0.2em] uppercase opacity-80 mt-1">Studio v3</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* TOGGLE BUTTON - Never Overlaps */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-8 h-8 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-all active:scale-90 shadow-sm shrink-0"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* 2. CREATIVE NAVIGATION */}
      <div className="flex-1 py-8 px-3.5 flex flex-col gap-3 overflow-y-auto overflow-x-hidden custom-scrollbar">
        {menu.map((item) => {
          const isActive = activePanel === item.value;
          const Icon = item.icon;

          return (
            <button
              key={item.value}
              onClick={() => setActivePanel(item.value)}
              className={`
                group relative flex items-center rounded-[22px] transition-all duration-300
                ${collapsed ? "justify-center h-14" : "px-5 h-14"}
                ${isActive ? "bg-white/[0.07] border border-white/[0.08] shadow-inner" : "hover:bg-white/[0.03] border border-transparent"}
              `}
            >
              {isActive && (
                <motion.div 
                  layoutId="active-designer-pill"
                  className="absolute left-0 w-1 h-6 bg-cyan-400 rounded-r-full shadow-[0_0_15px_#22d3ee]" 
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}

              <div className={`
                shrink-0 flex items-center justify-center transition-all duration-300
                ${isActive ? "text-cyan-400 scale-110" : "text-zinc-500 group-hover:text-zinc-100"}
              `}>
                <Icon size={20} strokeWidth={isActive ? 2.5 : 1.5} />
              </div>

              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`ml-4 text-[13px] font-medium tracking-tight whitespace-nowrap ${isActive ? "text-white" : "text-zinc-500 group-hover:text-zinc-300"}`}
                >
                  {item.label}
                </motion.span>
              )}
            </button>
          );
        })}
      </div>


    </motion.aside>
  );
}