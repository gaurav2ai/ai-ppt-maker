"use client";

import {
  motion,
} from "framer-motion";

const templates = [
  {
    name: "Modern",

    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1600&auto=format&fit=crop",

    color:
      "from-blue-500/30 to-indigo-500/20",
  },

  {
    name: "Startup",

    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop",

    color:
      "from-cyan-500/30 to-blue-500/20",
  },

  {
    name: "Minimal",

    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1600&auto=format&fit=crop",

    color:
      "from-orange-300/30 to-yellow-200/20",
  },
];

export default function Templates() {

  return (
    <section
      className="
        relative
        py-36
        px-6
        overflow-hidden
      "
    >

      {/* GLOW */}

      <div
        className="
          absolute
          right-[-200px]
          top-1/2
          -translate-y-1/2
          w-[500px]
          h-[500px]
          rounded-full
          bg-indigo-500/10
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

        {/* HEADER */}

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
            text-center
            mb-20
          "
        >

          <p
            className="
              text-sm
              uppercase
              tracking-[0.3em]
              text-blue-400
              mb-5
              font-bold
            "
          >
            Presentation Templates
          </p>

          <h2
            className="
              text-5xl
              md:text-6xl
              font-black
              tracking-tight
              leading-[1]
              max-w-5xl
              mx-auto
            "
          >
            Beautiful AI Templates
            Designed for Every
            Story
          </h2>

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
            Switch instantly between
            cinematic layouts,
            startup decks, minimal
            storytelling, and premium
            business presentations.
          </p>
        </motion.div>

        {/* TEMPLATE GRID */}

        <div
          className="
            grid
            lg:grid-cols-3
            gap-8
          "
        >

          {templates.map(
            (
              template,
              index,
            ) => (

              <motion.div
                key={
                  template.name
                }

                initial={{
                  opacity: 0,
                  y: 40,
                }}

                whileInView={{
                  opacity: 1,
                  y: 0,
                }}

                transition={{
                  delay:
                    index * 0.1,
                  duration: 0.6,
                }}

                viewport={{
                  once: true,
                  amount: 0.2,
                }}

                whileHover={{
                  y: -10,
                }}

                className="
                  relative
                  group
                "
              >

                {/* CARD */}

                <div
                  className="
                    relative
                    aspect-[16/10]
                    overflow-hidden
                    rounded-[34px]
                    border
                    border-white/10
                    bg-white/[0.03]
                    backdrop-blur-2xl
                    shadow-[0_30px_100px_rgba(0,0,0,0.45)]
                  "
                >

                  {/* IMAGE */}

                  <img
                    src={
                      template.image
                    }
                    alt={
                      template.name
                    }
                    className="
                      absolute
                      inset-0
                      w-full
                      h-full
                      object-cover
                      transition-transform
                      duration-700
                      group-hover:scale-110
                    "
                  />

                  {/* OVERLAY */}

                  <div
                    className={`
                      absolute
                      inset-0
                      bg-gradient-to-br
                      ${template.color}
                    `}
                  />

                  <div
                    className="
                      absolute
                      inset-0
                      bg-black/30
                    "
                  />

                  {/* FLOATING WINDOW */}

                  <div
                    className="
                      absolute
                      bottom-6
                      left-6
                      right-6
                      backdrop-blur-2xl
                      bg-white/[0.06]
                      border
                      border-white/10
                      rounded-3xl
                      p-5
                    "
                  >

                    <p
                      className="
                        text-xs
                        uppercase
                        tracking-[0.3em]
                        text-zinc-400
                        mb-3
                      "
                    >
                      Template
                    </p>

                    <h3
                      className="
                        text-3xl
                        font-black
                      "
                    >
                      {
                        template.name
                      }
                    </h3>

                    <p
                      className="
                        mt-3
                        text-zinc-300
                        leading-relaxed
                      "
                    >
                      Cinematic AI
                      storytelling with
                      premium layouts
                      and immersive
                      visuals.
                    </p>
                  </div>
                </div>
              </motion.div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}