"use client";

import {
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Type,
  Palette,
  Image as ImageIcon,
} from "lucide-react";

import { Slide }
from "@/app/lib/types";

type Props = {

  selectedElement:
    | "title"
    | "points"
    | "image"
    | "background";

  slide: Slide;

  updateSlide: (
    field: keyof Slide,
    value: any,
  ) => void;
};

export default function
UniversalToolbar({

  selectedElement,

  slide,

  updateSlide,

}: Props) {

  return (
    <div
      className="
        fixed
        top-5
        left-1/2
        -translate-x-1/2
        z-[999]

        flex
        items-center
        gap-4
        flex-wrap

        bg-[#0B0B0C]/85
        backdrop-blur-2xl

        border
        border-white/10

        px-5
        py-4

        rounded-[28px]

        shadow-[0_20px_80px_rgba(0,0,0,0.45)]
      "
    >

      {/* TEXT CONTROLS */}

      {(selectedElement ===
        "title"

        || selectedElement ===
        "points") && (

        <>
          {/* ICON */}

          <div
            className="
              w-11
              h-11

              rounded-2xl

              bg-cyan-500/10

              border
              border-cyan-500/20

              flex
              items-center
              justify-center
            "
          >
            <Type
              size={18}
              className="
                text-cyan-300
              "
            />
          </div>

          {/* FONT SIZE */}

          <div
            className="
              flex
              flex-col
              gap-1
            "
          >

            <p
              className="
                text-[10px]
                uppercase
                tracking-[0.25em]
                text-zinc-500
              "
            >
              Size
            </p>

            <input
              type="range"

              min="32"

              max="120"

              value={
                slide.titleSize
                || 72
              }

              onChange={(e) =>
                updateSlide(
                  "titleSize",

                  Number(
                    e.target.value,
                  ),
                )
              }

              className="
                w-[140px]
              "
            />
          </div>

          {/* COLOR */}

          <input
            type="color"

            value={
              slide.titleColor
              || "#ffffff"
            }

            onChange={(e) =>
              updateSlide(
                "titleColor",
                e.target.value,
              )
            }

            className="
              w-12
              h-12

              rounded-xl

              border
              border-white/10

              overflow-hidden

              cursor-pointer

              bg-transparent
            "
          />

          {/* BOLD */}

          <button

            onClick={() =>
              updateSlide(
                "fontWeight",

                slide.fontWeight ===
                "bold"

                  ? "normal"

                  : "bold",
              )
            }

            className={`
              w-11
              h-11

              rounded-xl

              border

              flex
              items-center
              justify-center

              transition-all

              ${
                slide.fontWeight ===
                "bold"

                  ? `
                    bg-cyan-500/15
                    border-cyan-500/30
                  `

                  : `
                    bg-white/[0.04]
                    border-white/10
                  `
              }
            `}
          >
            <Bold
              size={18}
              className="
                text-white
              "
            />
          </button>

          {/* ITALIC */}

          <button
            className="
              w-11
              h-11

              rounded-xl

              bg-white/[0.04]

              border
              border-white/10

              flex
              items-center
              justify-center
            "
          >
            <Italic
              size={18}
              className="
                text-white
              "
            />
          </button>

          {/* UNDERLINE */}

          <button
            className="
              w-11
              h-11

              rounded-xl

              bg-white/[0.04]

              border
              border-white/10

              flex
              items-center
              justify-center
            "
          >
            <Underline
              size={18}
              className="
                text-white
              "
            />
          </button>

          {/* ALIGNMENT */}

          <div
            className="
              flex
              gap-2
            "
          >

            <button

              onClick={() =>
                updateSlide(
                  "textAlign",
                  "left",
                )
              }

              className="
                w-11
                h-11

                rounded-xl

                bg-white/[0.04]

                border
                border-white/10

                flex
                items-center
                justify-center
              "
            >
              <AlignLeft
                size={18}
                className="
                  text-white
                "
              />
            </button>

            <button

              onClick={() =>
                updateSlide(
                  "textAlign",
                  "center",
                )
              }

              className="
                w-11
                h-11

                rounded-xl

                bg-white/[0.04]

                border
                border-white/10

                flex
                items-center
                justify-center
              "
            >
              <AlignCenter
                size={18}
                className="
                  text-white
                "
              />
            </button>

            <button

              onClick={() =>
                updateSlide(
                  "textAlign",
                  "right",
                )
              }

              className="
                w-11
                h-11

                rounded-xl

                bg-white/[0.04]

                border
                border-white/10

                flex
                items-center
                justify-center
              "
            >
              <AlignRight
                size={18}
                className="
                  text-white
                "
              />
            </button>
          </div>
        </>
      )}

      {/* IMAGE CONTROLS */}

      {selectedElement ===
        "image" && (

        <>
          <div
            className="
              w-11
              h-11

              rounded-2xl

              bg-pink-500/10

              border
              border-pink-500/20

              flex
              items-center
              justify-center
            "
          >
            <ImageIcon
              size={18}
              className="
                text-pink-300
              "
            />
          </div>

          {/* OPACITY */}

          <div
            className="
              flex
              flex-col
              gap-1
            "
          >

            <p
              className="
                text-[10px]
                uppercase
                tracking-[0.25em]
                text-zinc-500
              "
            >
              Opacity
            </p>

            <input
              type="range"

              min="0"

              max="1"

              step="0.1"

              value={
                slide.imageOpacity
                || 1
              }

              onChange={(e) =>
                updateSlide(
                  "imageOpacity",

                  Number(
                    e.target.value,
                  ),
                )
              }

              className="
                w-[140px]
              "
            />
          </div>

          {/* RADIUS */}

          <div
            className="
              flex
              flex-col
              gap-1
            "
          >

            <p
              className="
                text-[10px]
                uppercase
                tracking-[0.25em]
                text-zinc-500
              "
            >
              Radius
            </p>

            <input
              type="range"

              min="0"

              max="80"

              value={
                slide.imageRadius
                || 0
              }

              onChange={(e) =>
                updateSlide(
                  "imageRadius",

                  Number(
                    e.target.value,
                  ),
                )
              }

              className="
                w-[140px]
              "
            />
          </div>
        </>
      )}

      {/* BACKGROUND CONTROLS */}

      {selectedElement ===
        "background" && (

        <>
          <div
            className="
              w-11
              h-11

              rounded-2xl

              bg-violet-500/10

              border
              border-violet-500/20

              flex
              items-center
              justify-center
            "
          >
            <Palette
              size={18}
              className="
                text-violet-300
              "
            />
          </div>

          {/* BG COLOR */}

          <input
            type="color"

            value={
              slide.backgroundColor
              || "#000000"
            }

            onChange={(e) =>
              updateSlide(
                "backgroundColor",
                e.target.value,
              )
            }

            className="
              w-12
              h-12

              rounded-xl

              border
              border-white/10

              overflow-hidden

              cursor-pointer

              bg-transparent
            "
          />

          {/* BG URL */}

          <input
            type="text"

            value={
              slide.backgroundImage
              || ""
            }

            onChange={(e) =>
              updateSlide(
                "backgroundImage",
                e.target.value,
              )
            }

            placeholder="
              Paste image URL...
            "

            className="
              h-12
              w-[260px]

              rounded-2xl

              bg-white/[0.04]

              border
              border-white/10

              px-4

              outline-none

              text-sm
              text-white
            "
          />
        </>
      )}
    </div>
  );
}