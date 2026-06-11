"use client";

import {
  Loader2,
  ChevronRight,
  Share2,
  Layout,
  Palette,
  Sparkles,
  Zap,
} from "lucide-react";

import {
  LayoutType,
  ThemeType,
} from "../lib/types";

type Props = {
  topic: string;
  setTopic: (
    value: string,
  ) => void;

  generateSlides:
    () => void;

  loading: boolean;
  saving: boolean;

  layout: LayoutType;
  setLayout: (
    value: LayoutType,
  ) => void;

  theme: ThemeType;
  setTheme: (
    value: ThemeType,
  ) => void;

  credits: number;
};

export default function Navbar({
  topic,
  setTopic,
  generateSlides,
  loading,
  saving,
  layout,
  setLayout,
  theme,
  setTheme,
  credits,
}: Props) {
  return (
    <nav
      className="
        h-20
        px-8
        flex
        items-center
        justify-between
        bg-[#050505]/40
        backdrop-blur-3xl
        border-b
        border-white/[0.08]
        z-50
        shrink-0
      "
    >
      {/* LEFT */}
      <div
        className="
          relative
          group
        "
      >
        <div
          className="
            absolute
            -inset-0.5
            bg-gradient-to-r
            from-purple-500
            to-blue-500
            rounded-2xl
            blur
            opacity-20
            group-focus-within:opacity-40
            transition
            duration-1000
          "
        />

        <div
          className="
            relative
            flex
            items-center
            gap-3
            bg-[#0C0C0D]
            border
            border-white/10
            rounded-2xl
            px-4
            py-2.5
            w-[420px]
          "
        >
          <div
            className="
              flex
              items-center
              justify-center
              bg-gradient-to-br
              from-indigo-500/20
              to-purple-500/20
              p-2
              rounded-xl
              border
              border-indigo-500/20
            "
          >
            <Sparkles
              size={16}
              className="
                text-indigo-400
              "
            />
          </div>

          <input
            value={topic}
            onChange={(e) =>
              setTopic(
                e.target.value,
              )
            }
            className="
              bg-transparent
              w-full
              text-[13px]
              font-medium
              text-white
              outline-none
              placeholder:text-zinc-500
            "
            placeholder="Describe your vision..."
          />

          <button
            onClick={
              generateSlides
            }
            disabled={
              loading
            }
            className="
              p-1.5
              rounded-lg
              bg-white/5
              hover:bg-white/10
              text-white/70
              hover:text-white
              transition-all
            "
          >
            {loading ? (
              <Loader2
                className="
                  animate-spin
                "
                size={18}
              />
            ) : (
              <ChevronRight
                size={20}
              />
            )}
          </button>
        </div>
      </div>

      {/* RIGHT */}
      <div
        className="
          flex
          items-center
          gap-4
        "
      >
        {/* CREDITS */}
        <div
          className="
            flex
            items-center
            gap-2
            px-4
            py-2.5
            rounded-2xl
            border
            border-cyan-400/15
            bg-cyan-500/5
            backdrop-blur-xl
          "
        >
          <Zap
            size={15}
            className="
              text-cyan-400
            "
          />

          <span
            className="
              text-[11px]
              uppercase
              tracking-widest
              font-black
              text-cyan-300
            "
          >
            {credits}/5 Credits
          </span>
        </div>

        {/* LAYOUT/THEME */}
        <div
          className="
            flex
            items-center
            p-1.5
            bg-zinc-900/50
            border
            border-white/10
            rounded-2xl
          "
        >
          <div
            className="
              flex
              items-center
              gap-2
              px-3
              border-r
              border-white/5
            "
          >
            <Layout
              size={14}
              className="
                text-zinc-500
              "
            />

            <select
              value={layout}
              onChange={(e) =>
                setLayout(
                  e.target
                    .value as LayoutType,
                )
              }
              className="
                bg-transparent
                text-[11px]
                font-bold
                uppercase
                text-zinc-400
                outline-none
              "
            >
              <option value="split">
                Split
              </option>
              <option value="hero">
                Hero
              </option>
              <option value="centered">
                Minimal
              </option>
            </select>
          </div>

          <div
            className="
              flex
              items-center
              gap-2
              px-3
            "
          >
            <Palette
              size={14}
              className="
                text-zinc-500
              "
            />

            <select
              value={theme}
              onChange={(e) =>
                setTheme(
                  e.target
                    .value as ThemeType,
                )
              }
              className="
                bg-transparent
                text-[11px]
                font-bold
                uppercase
                text-zinc-400
                outline-none
              "
            >
              <option value="modern">
                Modern
              </option>
              <option value="dark">
                Stealth
              </option>
              <option value="startup">
                Startup
              </option>
              <option value="minimal">
                Art
              </option>
            </select>
          </div>
        </div>

        {/* SAVE */}
        <div
          className="
            flex
            items-center
            gap-2
            px-4
            py-2
            rounded-xl
            border
            border-white/10
            bg-white/[0.03]
          "
        >
          <div
            className={`
              w-2
              h-2
              rounded-full
              ${
                saving
                  ? "bg-yellow-400 animate-pulse"
                  : "bg-green-400"
              }
            `}
          />

          <span
            className="
              text-[11px]
              uppercase
              font-bold
              text-zinc-400
            "
          >
            {saving
              ? "Saving..."
              : "Saved"}
          </span>
        </div>

        {/* EXPORT */}
        <button
          className="
            px-6
            py-2.5
            rounded-xl
            bg-gradient-to-r
            from-indigo-600
            to-purple-600
            flex
            items-center
            gap-2
          "
        >
          <Share2
            size={15}
            className="
              text-white
            "
          />
          <span
            className="
              text-[11px]
              font-black
              uppercase
              text-white
            "
          >
            Export
          </span>
        </button>
      </div>
    </nav>
  );
}