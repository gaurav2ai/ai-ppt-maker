"use client";

import Link from "next/link";

import {
  Sparkles,
  Wand2,
  Presentation,
  ArrowRight,
} from "lucide-react";

import {
  motion,
} from "framer-motion";

export default function DashboardHero() {

  return (
    <section
      className="
        relative
        px-6
        pt-12
        pb-10
        overflow-hidden
      "
    >

      {/* BG GLOW */}

      <div
        className="
          absolute
          top-[-200px]
          right-[-150px]
          w-[500px]
          h-[500px]
          rounded-full
          bg-blue-500/10
          blur-3xl
        "
      />

      <div
        className="
          relative
          z-10
          max-w-7xl
          mx-auto
        "
      >

        {/* HERO CARD */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}

          animate={{
            opacity: 1,
            y: 0,
          }}

          transition={{
            duration: 0.6,
          }}

          className="
            relative
            overflow-hidden
            rounded-[40px]
            border
            border-white/10
            bg-gradient-to-br
            from-[#111827]
            to-[#1E3A8A]
            p-10
            md:p-14
            shadow-[0_40px_140px_rgba(0,0,0,0.45)]
          "
        >

          {/* IMAGE */}

          <img
            src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1600&auto=format&fit=crop"
            alt=""
            className="
              absolute
              inset-0
              w-full
              h-full
              object-cover
              opacity-20
            "
          />

          {/* OVERLAY */}

          <div
            className="
              absolute
              inset-0
              bg-black/30
            "
          />

          {/* CONTENT */}

          <div
            className="
              relative
              z-10
              max-w-3xl
            "
          >

            {/* BADGE */}

            <div
              className="
                inline-flex
                items-center
                gap-2
                px-4
                py-2
                rounded-full
                bg-white/10
                backdrop-blur-xl
                border
                border-white/10
                text-sm
                text-zinc-200
                mb-7
              "
            >

              <Sparkles
                size={16}
              />

              AI Workspace
            </div>

            {/* TITLE */}

            <h1
              className="
                text-5xl
                md:text-7xl
                font-black
                tracking-tight
                leading-[0.92]
              "
            >
              Create Stunning
              AI Presentations
              Faster Than Ever
            </h1>

            {/* SUBTEXT */}

            <p
              className="
                mt-8
                text-zinc-300
                text-lg
                leading-relaxed
                max-w-2xl
              "
            >
              Generate cinematic
              presentations with
              intelligent layouts,
              immersive visuals,
              AI storytelling,
              and real-time editing.
            </p>

            {/* BUTTONS */}

            <div
              className="
                mt-10
                flex
                flex-wrap
                gap-4
              "
            >

              <Link
                href="/editor/new"
                className="
                  flex
                  items-center
                  gap-2
                  bg-white
                  text-black
                  px-7
                  py-4
                  rounded-2xl
                  font-bold
                  hover:scale-105
                  transition-transform
                "
              >

                <Wand2
                  size={18}
                />

                Generate Presentation
              </Link>

              <Link
                href="/templates"
                className="
                  flex
                  items-center
                  gap-2
                  border
                  border-white/10
                  bg-white/[0.03]
                  backdrop-blur-xl
                  px-7
                  py-4
                  rounded-2xl
                  font-semibold
                  text-zinc-300
                  hover:bg-white/[0.05]
                  transition-all
                "
              >

                <Presentation
                  size={18}
                />

                Explore Templates

                <ArrowRight
                  size={16}
                />
              </Link>
            </div>
          </div>

          {/* FLOATING STATS */}

          <motion.div
            animate={{
              y: [0, -10, 0],
            }}

            transition={{
              duration: 5,
              repeat: Infinity,
            }}

            className="
              hidden
              xl:block
              absolute
              right-10
              bottom-10
              backdrop-blur-2xl
              bg-white/[0.06]
              border
              border-white/10
              rounded-[32px]
              p-7
              w-[260px]
              shadow-[0_20px_80px_rgba(0,0,0,0.45)]
            "
          >

            <p
              className="
                text-xs
                uppercase
                tracking-[0.3em]
                text-zinc-400
                mb-4
              "
            >
              Productivity
            </p>

            <h3
              className="
                text-5xl
                font-black
              "
            >
              10x
            </h3>

            <p
              className="
                mt-3
                text-zinc-300
                leading-relaxed
              "
            >
              Faster presentation
              creation using AI
              generation workflows.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}