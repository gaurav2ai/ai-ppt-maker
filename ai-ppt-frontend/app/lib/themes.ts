import {
  ThemeConfig,
  ThemeType,
} from "./types";

export const themes: Record<
  ThemeType,
  ThemeConfig
> = {
  modern: {
    bg: "bg-white",

    text: "text-slate-950",

    sub: "text-slate-500",

    accent: "bg-blue-600",

    card: "bg-slate-50/80",

    border: "border-slate-100",
  },

  dark: {
    bg: "bg-[#050505]",

    text: "text-zinc-50",

    sub: "text-zinc-500",

    accent: "bg-white",

    card: "bg-white/[0.03]",

    border: "border-white/[0.08]",
  },

  startup: {
    bg: "bg-[#010816]",

    text: "text-white",

    sub: "text-cyan-400/60",

    accent:
      "bg-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.5)]",

    card: "bg-cyan-950/20",

    border:
      "border-cyan-500/20",
  },

  minimal: {
    bg: "bg-[#FDFCFB]",

    text: "text-[#1C1917]",

    sub: "text-[#78716C]",

    accent: "bg-[#C2410C]",

    card: "bg-[#F5F5F4]",

    border: "border-[#E7E5E4]",
  },
};