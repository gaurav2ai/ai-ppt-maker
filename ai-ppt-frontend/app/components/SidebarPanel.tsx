"use client";

import {
  LayoutDashboard,
  Type,
  Image as ImageIcon,
  Palette,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
} from "lucide-react";

import {
  LayoutType,
  Slide,
  ThemeType,
} from "../lib/types";

type PanelType =
  | "slides"
  | "layout"
  | "text"
  | "image"
  | "theme"
  | "animation";

type Props = {

  activePanel:
    PanelType;

  slide: Slide;

  updateSlide: (
    field: keyof Slide,
    value: any,
  ) => void;

  layout: LayoutType;

  setLayout: (
    value: LayoutType,
  ) => void;

  theme: ThemeType;

  setTheme: (
    value: ThemeType,
  ) => void;
};

export default function
SidebarPanel({

  activePanel,

  slide,

  updateSlide,

  layout,

  setLayout,

}: Props) {

  const panelTitle = {

    layout: {
      title: "Layout Studio",
      icon:
        LayoutDashboard,
    },

    text: {
      title: "Typography",
      icon: Type,
    },

    image: {
      title: "Media Studio",
      icon:
        ImageIcon,
    },

    theme: {
      title: "Theme",
      icon:
        Palette,
    },

    slides: {
      title: "Slides",
      icon:
        LayoutDashboard,
    },

    animation: {
      title: "Animation",
      icon:
        LayoutDashboard,
    },
  };

  const current =
    panelTitle[
      activePanel
    ];

  const Icon =
    current.icon;

  return (
    <div
      className="
        h-full
        overflow-y-auto

        bg-[#0B0B0C]/92
        backdrop-blur-3xl

        border-r
        border-white/10

        p-5

        flex
        flex-col
        gap-5
      "
    >

      {/* HEADER */}

      <div
        className="
          mb-2
        "
      >

        <div
          className="
            w-14
            h-14

            rounded-[22px]

            bg-cyan-500/10

            border
            border-cyan-500/20

            flex
            items-center
            justify-center

            mb-4

            shadow-[0_0_30px_rgba(34,211,238,0.15)]
          "
        >

          <Icon
            size={24}
            className="
              text-cyan-300
            "
          />
        </div>

        <p
          className="
            text-[11px]
            uppercase
            tracking-[0.3em]
            text-cyan-400
            font-black
            mb-2
          "
        >
          TOOL STUDIO
        </p>

        <h2
          className="
            text-3xl
            font-black
            text-white
            tracking-tight
          "
        >
          {current.title}
        </h2>
      </div>

      {/* TEXT PANEL */}

      {activePanel ===
        "text" && (

        <div
          className="
            space-y-5
          "
        >

          {/* TITLE SIZE */}

          <div
            className="
              rounded-[28px]

              border
              border-white/10

              bg-white/[0.03]

              p-5
            "
          >

            <div
              className="
                flex
                items-center
                justify-between
                mb-4
              "
            >

              <p
                className="
                  text-sm
                  font-semibold
                  text-white
                "
              >
                Title Size
              </p>

              <span
                className="
                  text-xs
                  text-cyan-300
                "
              >
                {slide.titleSize || 72}px
              </span>
            </div>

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
                w-full
              "
            />
          </div>

          {/* TEXT SIZE */}

          <div
            className="
              rounded-[28px]

              border
              border-white/10

              bg-white/[0.03]

              p-5
            "
          >

            <div
              className="
                flex
                items-center
                justify-between
                mb-4
              "
            >

              <p
                className="
                  text-sm
                  font-semibold
                  text-white
                "
              >
                Body Size
              </p>

              <span
                className="
                  text-xs
                  text-cyan-300
                "
              >
                {slide.fontSize || 24}px
              </span>
            </div>

            <input
              type="range"

              min="14"

              max="40"

              value={
                slide.fontSize
                || 24
              }

              onChange={(e) =>
                updateSlide(
                  "fontSize",

                  Number(
                    e.target.value,
                  ),
                )
              }

              className="
                w-full
              "
            />
          </div>

          {/* TITLE COLOR */}

          <div
            className="
              rounded-[28px]

              border
              border-white/10

              bg-white/[0.03]

              p-5
            "
          >

            <p
              className="
                text-sm
                font-semibold
                text-white
                mb-4
              "
            >
              Title Color
            </p>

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
                w-full
                h-14

                rounded-2xl

                overflow-hidden

                bg-transparent
              "
            />
          </div>

          {/* ALIGNMENT */}

          <div
            className="
              rounded-[28px]

              border
              border-white/10

              bg-white/[0.03]

              p-5
            "
          >

            <p
              className="
                text-sm
                font-semibold
                text-white
                mb-4
              "
            >
              Alignment
            </p>

            <div
              className="
                grid
                grid-cols-3
                gap-3
              "
            >

              {[
                {
                  icon:
                    AlignLeft,

                  value:
                    "left",
                },

                {
                  icon:
                    AlignCenter,

                  value:
                    "center",
                },

                {
                  icon:
                    AlignRight,

                  value:
                    "right",
                },
              ].map(
                ({
                  icon: Icon,
                  value,
                }) => (

                  <button

                    key={value}

                    onClick={() =>
                      updateSlide(
                        "textAlign",
                        value,
                      )
                    }

                    className={`
                      h-12

                      rounded-2xl

                      border

                      flex
                      items-center
                      justify-center

                      transition-all

                      ${
                        slide.textAlign ===
                        value

                          ? `
                            bg-cyan-500/15
                            border-cyan-500/30
                            text-cyan-300
                          `

                          : `
                            border-white/10
                            bg-white/[0.03]
                            text-zinc-400
                          `
                      }
                    `}
                  >

                    <Icon
                      size={18}
                    />
                  </button>
                ),
              )}
            </div>
          </div>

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
              h-14

              rounded-[24px]

              border

              flex
              items-center
              justify-center
              gap-3

              font-semibold

              transition-all

              ${
                slide.fontWeight ===
                "bold"

                  ? `
                    bg-cyan-500/15
                    border-cyan-500/30
                    text-cyan-300
                  `

                  : `
                    border-white/10
                    bg-white/[0.03]
                    text-zinc-300
                  `
              }
            `}
          >

            <Bold
              size={18}
            />

            Bold Text
          </button>
        </div>
      )}

      {/* IMAGE PANEL */}

      {activePanel ===
        "image" && (

        <div
          className="
            space-y-5
          "
        >

          {/* IMAGE URL */}

          <div
            className="
              rounded-[28px]

              border
              border-white/10

              bg-white/[0.03]

              p-5
            "
          >

            <p
              className="
                text-sm
                font-semibold
                text-white
                mb-4
              "
            >
              Background Image
            </p>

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
                w-full
                h-12

                rounded-2xl

                bg-black/30

                border
                border-white/10

                px-4

                outline-none

                text-sm
                text-white
              "
            />
          </div>

          {/* OPACITY */}

          <div
            className="
              rounded-[28px]

              border
              border-white/10

              bg-white/[0.03]

              p-5
            "
          >

            <div
              className="
                flex
                items-center
                justify-between
                mb-4
              "
            >

              <p
                className="
                  text-sm
                  font-semibold
                  text-white
                "
              >
                Image Opacity
              </p>

              <span
                className="
                  text-xs
                  text-cyan-300
                "
              >
                {slide.imageOpacity || 1}
              </span>
            </div>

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
                w-full
              "
            />
          </div>

          {/* RADIUS */}

          <div
            className="
              rounded-[28px]

              border
              border-white/10

              bg-white/[0.03]

              p-5
            "
          >

            <div
              className="
                flex
                items-center
                justify-between
                mb-4
              "
            >

              <p
                className="
                  text-sm
                  font-semibold
                  text-white
                "
              >
                Image Radius
              </p>

              <span
                className="
                  text-xs
                  text-cyan-300
                "
              >
                {slide.imageRadius || 0}px
              </span>
            </div>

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
                w-full
              "
            />
          </div>
        </div>
      )}

      {/* LAYOUT PANEL */}

      {activePanel ===
        "layout" && (

        <div
          className="
            space-y-4
          "
        >

          {[
            {
              id: "hero",
              title:
                "Hero",
              desc:
                "Cinematic hero section",
            },

            {
              id: "split",
              title:
                "Split",
              desc:
                "Balanced content layout",
            },

            {
              id: "centered",
              title:
                "Minimal",
              desc:
                "Centered storytelling",
            },
          ].map(
            (item) => (

              <button

                key={item.id}

                onClick={() =>
                  setLayout(
                    item.id as LayoutType,
                  )
                }

                className={`
                  w-full

                  rounded-[28px]

                  border

                  p-5

                  text-left

                  transition-all

                  ${
                    layout ===
                    item.id

                      ? `
                        bg-cyan-500/10
                        border-cyan-500/30

                        shadow-[0_0_30px_rgba(34,211,238,0.12)]
                      `

                      : `
                        bg-white/[0.03]
                        border-white/10
                      `
                  }
                `}
              >

                <h3
                  className="
                    text-lg
                    font-bold
                    text-white
                    mb-1
                  "
                >
                  {item.title}
                </h3>

                <p
                  className="
                    text-sm
                    text-zinc-500
                  "
                >
                  {item.desc}
                </p>
              </button>
            ),
          )}
        </div>
      )}
    </div>
  );
}