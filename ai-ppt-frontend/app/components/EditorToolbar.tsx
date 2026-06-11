"use client";

import {
  Bold,
  AlignLeft,
  AlignCenter,
  AlignRight,
  PaintBucket,
} from "lucide-react";
import { motion } from "framer-motion";
import { Slide } from "../lib/types";

type Props = {
  updateSlide: (field: keyof Slide, value: any) => void;
  currentSlide: Slide;
};

const colors = [
  "#ffffff", "#94a3b8", "#475569", "#ef4444", 
  "#f97316", "#eab308", "#22c55e", "#3b82f6", 
  "#8b5cf6", "#ec4899",
];

export default function EditorToolbar({ updateSlide, currentSlide }: Props) {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0, x: "-50%" }}
      animate={{ y: 0, opacity: 1, x: "-50%" }}
      className="
        absolute
        bottom-10
        left-1/2
        z-50
        flex
        items-center
        gap-2
        px-4
        py-2.5
        rounded-2xl
        border
        border-white/10
        bg-[#09090B]/90
        backdrop-blur-xl
        shadow-[0_20px_50px_rgba(0,0,0,0.4)]
      "
    >
      {/* 📏 FONT SIZE SLIDER */}
      <div className="flex items-center gap-3 px-3 border-r border-white/5 mr-1">
        <input
          type="range"
          min="16"
          max="120"
          value={currentSlide?.titleSize || 42}
          onChange={(e) => updateSlide("titleSize", Number(e.target.value))}
          className="
            w-24 h-1 bg-zinc-800 rounded-full appearance-none cursor-pointer
            accent-white hover:accent-indigo-400 transition-all
          "
        />
        <span className="text-[11px] font-bold text-zinc-400 tabular-nums w-5">
          {currentSlide?.titleSize || 42}
        </span>
      </div>

      {/* ✍️ TEXT STYLE CONTROLS */}
      <div className="flex items-center gap-1">
        <button
          onClick={() => updateSlide("fontWeight", currentSlide?.fontWeight === "bold" ? "normal" : "bold")}
          className={`
            p-2 rounded-xl transition-all duration-200
            ${currentSlide?.fontWeight === "bold" ? "bg-white text-black" : "text-zinc-400 hover:bg-white/5"}
          `}
        >
          <Bold size={16} />
        </button>

        <div className="w-[1px] h-4 bg-white/5 mx-1" />

        {[
          { id: "left", Icon: AlignLeft },
          { id: "center", Icon: AlignCenter },
          { id: "right", Icon: AlignRight },
        ].map(({ id, Icon }) => (
          <button
            key={id}
            onClick={() => updateSlide("textAlign", id)}
            className={`
              p-2 rounded-xl transition-all duration-200
              ${currentSlide?.textAlign === id ? "bg-white/10 text-white" : "text-zinc-500 hover:text-zinc-300 hover:bg-white/5"}
            `}
          >
            <Icon size={16} />
          </button>
        ))}
      </div>

      <div className="w-[1px] h-4 bg-white/5 mx-1" />

      {/* 🌈 COLOR PICKER SECTION */}
      <div className="flex items-center gap-2 pl-2">
        <PaintBucket size={14} className="text-zinc-500 mr-1" />
        <div className="flex items-center gap-1.5">
          {colors.map((color) => (
            <button
              key={color}
              onClick={() => updateSlide("titleColor", color)}
              className={`
                w-5 h-5 rounded-full border-2 transition-all duration-300 hover:scale-125 active:scale-95
                ${currentSlide?.titleColor === color ? "border-white scale-110 shadow-lg" : "border-transparent"}
              `}
              style={{ background: color }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}