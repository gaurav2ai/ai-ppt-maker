// ============================
// CENTERED LAYOUT FINAL
// ============================

"use client";

import TextareaAutosize from "react-textarea-autosize";

import { Slide } from "../lib/types";

import {
  getImg,
} from "../lib/helpers";

type Props = {
  slide: Slide;

  updateSlide: (
    field: keyof Slide,
    value: any,
  ) => void;

  selectedElement:
    | "title"
    | "points"
    | "image"
    | "background";

  setSelectedElement: (
    value:
      | "title"
      | "points"
      | "image"
      | "background",
  ) => void;

  setActivePanel: (
    value:
      | "slides"
      | "layout"
      | "text"
      | "image"
      | "theme"
      | "animation",
  ) => void;
};

export default function CenteredLayout({
  slide,
  updateSlide,
  selectedElement,
  setSelectedElement,
  setActivePanel,
}: Props){

  return (
    <div
      className="
        relative
        w-full
        h-full
        overflow-hidden
        bg-gradient-to-br
        from-[#f8f5f0]
        via-[#fdfbf8]
        to-[#efe7dc]
      "
    >

      {/* BG IMAGE */}

      <div

        onClick={() =>
          setSelectedElement(
            "image",
          )
        }

        className={`
          absolute
          inset-0
          overflow-hidden
          transition-all

          ${
            selectedElement ===
            "image"

              ? `
                ring-4
                ring-cyan-500
                ring-inset
              `

              : ""
          }
        `}
      >

        <img

          src={
            slide.backgroundImage

              ? slide.backgroundImage

              : getImg(
                  slide.image,
                )
          }

          alt=""

          style={{
            opacity:
              slide.imageOpacity
              || 0.12,

            borderRadius:
              `${
                slide.imageRadius
                || 0
              }px`,

            objectPosition:
              "center center",
          }}

          className="
            absolute
            inset-0
            w-full
            h-full
            object-cover
            blur-[2px]
            scale-105
          "
        />
      </div>

      {/* GLOW */}

      <div
        className="
          absolute
          top-[-120px]
          left-[-120px]
          w-[500px]
          h-[500px]
          rounded-full
          bg-orange-200/40
          blur-3xl
        "
      />

      <div
        className="
          absolute
          bottom-[-160px]
          right-[-120px]
          w-[520px]
          h-[520px]
          rounded-full
          bg-pink-200/30
          blur-3xl
        "
      />

      {/* OVERLAY */}

      <div
        className="
          absolute
          inset-0
          bg-gradient-to-br
          from-white/30
          via-transparent
          to-black/[0.02]
        "
      />

      {/* CONTENT */}

      <div
        className="
          relative
          z-10
          h-full
          max-w-4xl
          mx-auto
          flex
          flex-col
          justify-center
          items-center
          text-center
          px-16
        "
      >

        {/* LABEL */}

        <p
          className="
            text-[11px]
            uppercase
            tracking-[0.35em]
            text-zinc-500
            font-black
            mb-6
          "
        >
          Minimal Presentation
        </p>

        {/* TITLE */}

        <div

          onClick={() =>
            setSelectedElement(
              "title",
            )
          }

          className={`
            rounded-2xl
            transition-all
            mb-8

            ${
              selectedElement ===
              "title"

                ? `
                  ring-2
                  ring-cyan-500
                  bg-cyan-500/5
                  p-3
                `

                : ""
            }
          `}
        >

          <TextareaAutosize

            value={
              slide.title
            }

            onChange={(
              e,
            ) =>
              updateSlide(
                "title",
                e.target.value,
              )
            }

            style={{
              fontSize:
                `${
                  slide.titleSize
                  || 72
                }px`,

              color:
                slide.titleColor
                || "#1f2937",

              textAlign:
                slide.textAlign
                || "center",

              fontWeight:
                slide.fontWeight
                || "900",
            }}

            className="
              bg-transparent
              outline-none
              resize-none
              border-none
              leading-[0.95]
              tracking-tight
              overflow-hidden
              w-full
              max-w-[760px]
            "
          />
        </div>

        {/* POINTS */}

        <div
          className="
            max-w-3xl
            space-y-4
          "
        >

          {slide.points.map(
            (
              point,
              index,
            ) => (

              <TextareaAutosize

                key={index}

                value={point}

                onClick={() =>
                  setSelectedElement(
                    "points",
                  )
                }

                onChange={(
                  e,
                ) => {

                  const updated =
                    [
                      ...slide.points,
                    ];

                  updated[
                    index
                  ] =
                    e.target.value;

                  updateSlide(
                    "points",
                    updated,
                  );
                }}

                style={{
                  fontSize:
                    `${
                      slide.fontSize
                      || 22
                    }px`,

                  color:
                    slide.textColor
                    || "#44403C",

                  textAlign:
                    slide.textAlign
                    || "center",

                  fontWeight:
                    slide.fontWeight
                    || "500",
                }}

                className={`
                  bg-white/60
                  backdrop-blur-xl
                  border
                  border-black/5
                  rounded-2xl
                  px-6
                  py-4
                  shadow-[0_10px_40px_rgba(0,0,0,0.06)]
                  leading-relaxed
                  resize-none
                  outline-none
                  w-full

                  ${
                    selectedElement ===
                    "points"

                      ? `
                        ring-2
                        ring-cyan-500
                      `

                      : ""
                  }
                `}
              />
            ),
          )}
        </div>
      </div>
    </div>
  );
}