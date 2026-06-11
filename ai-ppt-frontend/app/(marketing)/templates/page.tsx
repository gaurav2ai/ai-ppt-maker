"use client";

const templates = [
  {
    name: "Modern",

    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1600&auto=format&fit=crop",
  },

  {
    name: "Startup",

    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop",
  },

  {
    name: "Minimal",

    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1600&auto=format&fit=crop",
  },

  {
    name: "Corporate",

    image:
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1600&auto=format&fit=crop",
  },

  {
    name: "Cinematic",

    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop",
  },

  {
    name: "Dark Pro",

    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1600&auto=format&fit=crop",
  },
];

export default function TemplatesPage() {

  return (
    <main
      className="
        min-h-screen
        bg-black
        text-white
        px-6
        py-32
        overflow-hidden
      "
    >

      {/* HEADER */}

      <div
        className="
          max-w-5xl
          mx-auto
          text-center
          mb-24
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
          Templates
        </p>

        <h1
          className="
            text-5xl
            md:text-7xl
            font-black
            tracking-tight
            leading-[0.95]
          "
        >
          AI Templates for
          Every Presentation
        </h1>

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
          Explore cinematic AI
          presentation templates
          crafted for startups,
          storytelling, education,
          and business.
        </p>
      </div>

      {/* GRID */}

      <div
        className="
          max-w-7xl
          mx-auto
          grid
          md:grid-cols-2
          xl:grid-cols-3
          gap-8
        "
      >

        {templates.map(
          (
            template,
          ) => (

            <div
              key={template.name}
              className="
                group
                relative
                overflow-hidden
                rounded-[34px]
                border
                border-white/10
                bg-white/[0.03]
                backdrop-blur-2xl
                aspect-[16/10]
                cursor-pointer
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
                className="
                  absolute
                  inset-0
                  bg-black/35
                "
              />

              {/* CONTENT */}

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
                  AI Template
                </p>

                <h2
                  className="
                    text-3xl
                    font-black
                  "
                >
                  {
                    template.name
                  }
                </h2>

                <p
                  className="
                    mt-3
                    text-zinc-300
                    leading-relaxed
                  "
                >
                  Premium cinematic
                  storytelling with
                  immersive layouts
                  and visuals.
                </p>
              </div>
            </div>
          ),
        )}
      </div>
    </main>
  );
}