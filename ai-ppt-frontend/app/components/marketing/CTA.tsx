"use client";

import Link from "next/link";

import {
  ArrowRight,
} from "lucide-react";

import {
  motion,
} from "framer-motion";

export default function CTA() {

  return (
    <section
      className="
        relative
        py-40
        px-6
        overflow-hidden
      "
    >

      {/* BG GLOW */}

      <div
        className="
          absolute
          inset-0
          flex
          items-center
          justify-center
        "
      >

        <div
          className="
            w-[700px]
            h-[700px]
            rounded-full
            bg-blue-500/10
            blur-3xl
          "
        />
      </div>

      {/* CONTENT */}

      <motion.div
        initial={{
          opacity: 0,
          y: 30,
        }}

        whileInView={{
          opacity: 1,
          y: 0,
        }}

        transition={{
          duration: 0.6,
        }}

        viewport={{
          once: true,
        }}

        className="
          relative
          z-10
          max-w-5xl
          mx-auto
          text-center
          border
          border-white/10
          bg-white/[0.03]
          backdrop-blur-2xl
          rounded-[40px]
          px-10
          py-20
          shadow-[0_30px_120px_rgba(0,0,0,0.45)]
        "
      >

        {/* LABEL */}

        <p
          className="
            text-sm
            uppercase
            tracking-[0.3em]
            text-blue-400
            mb-6
            font-bold
          "
        >
          Start Creating Today
        </p>

        {/* HEADLINE */}

        <h2
          className="
            text-5xl
            md:text-7xl
            font-black
            tracking-tight
            leading-[0.95]
            max-w-4xl
            mx-auto
          "
        >
          Transform Ideas Into
          Cinematic AI
          Presentations
        </h2>

        {/* SUBTEXT */}

        <p
          className="
            mt-8
            text-zinc-400
            text-lg
            max-w-2xl
            mx-auto
            leading-relaxed
          "
        >
          Create visually stunning
          presentations with AI
          storytelling, premium
          layouts, animations,
          templates, and real-time
          editing.
        </p>

        {/* BUTTONS */}

        <div
          className="
            mt-12
            flex
            flex-wrap
            justify-center
            gap-5
          "
        >

          <Link
            href="/sign-up"
            className="
              flex
              items-center
              gap-2
              bg-white
              text-black
              px-8
              py-4
              rounded-full
              font-black
              hover:scale-105
              transition-transform
            "
          >

            Start Free

            <ArrowRight
              size={18}
            />
          </Link>

          <Link
            href="/templates"
            className="
              border
              border-white/10
              bg-white/[0.03]
              backdrop-blur-xl
              px-8
              py-4
              rounded-full
              font-semibold
              text-zinc-300
              hover:bg-white/[0.05]
              transition-all
            "
          >
            Explore Templates
          </Link>
        </div>

        {/* STATS */}

        <div
          className="
            mt-16
            flex
            flex-wrap
            justify-center
            gap-14
          "
        >

          {[
            {
              value: "50K+",
              label:
                "Slides Generated",
            },

            {
              value: "10x",
              label:
                "Faster Creation",
            },

            {
              value: "4.9★",
              label:
                "User Rating",
            },
          ].map(
            (
              item,
            ) => (

              <div
                key={
                  item.label
                }
              >

                <h3
                  className="
                    text-4xl
                    font-black
                  "
                >
                  {
                    item.value
                  }
                </h3>

                <p
                  className="
                    mt-2
                    text-zinc-500
                  "
                >
                  {
                    item.label
                  }
                </p>
              </div>
            ),
          )}
        </div>
      </motion.div>
    </section>
  );
}