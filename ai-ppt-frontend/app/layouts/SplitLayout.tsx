// ============================
// SPLIT LAYOUT FINAL FIXED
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

export default function SplitLayout({
  slide,
  updateSlide,
  selectedElement,
  setSelectedElement,
  setActivePanel,
}: Props) {

  return (
    <div
      className="
        w-full
        h-full
        grid
        grid-cols-2
        bg-[#0B0B0C]
        overflow-hidden
      "
    >

      {/* LEFT */}

      <div
        className="
          relative
          flex
          flex-col
          justify-center
          px-14
          py-14
          overflow-y-auto
        "
      >

        {/* GLOW */}

        <div
          className="
            absolute
            top-[-100px]
            left-[-100px]
            w-[300px]
            h-[300px]
            rounded-full
            bg-cyan-500/10
            blur-3xl
          "
        />

        {/* LABEL */}

        <p
          className="
            text-[11px]
            uppercase
            tracking-[0.35em]
            text-zinc-500
            font-black
            mb-8
            relative
            z-10
          "
        >
          Key Insights
        </p>

        {/* POINTS */}

        <div
          className="
            space-y-5
            relative
            z-10
          "
        >

          {slide.points.map(
            (
              point,
              index,
            ) => (

              <div

                key={index}

                onClick={() => {

                  setSelectedElement(
                    "points",
                  );

                  setActivePanel(
                    "text",
                  );
                }}

                className={`
                  flex
                  items-start
                  gap-4
                  rounded-2xl
                  transition-all

                  ${
                    selectedElement ===
                    "points"

                      ? `
                        ring-2
                        ring-cyan-500
                        bg-cyan-500/5
                        p-2
                      `

                      : ""
                  }
                `}
              >

                <div
                  className="
                    w-2
                    h-2
                    rounded-full
                    bg-cyan-400
                    mt-2.5
                    shrink-0
                  "
                />

                <TextareaAutosize

                  value={point}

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
                      || "#d4d4d8",

                    textAlign:
                      slide.textAlign
                      || "left",

                    fontWeight:
                      slide.fontWeight
                      || "500",
                  }}

                  className="
                    bg-transparent
                    outline-none
                    resize-none
                    border-none
                    leading-relaxed
                    w-full
                  "
                />
              </div>
            ),
          )}
        </div>
      </div>

      {/* RIGHT */}

      <div

        onClick={() => {

          setSelectedElement(
            "image",
          );

          setActivePanel(
            "image",
          );
        }}

        className={`
          relative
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

        {/* IMAGE */}

        <img

          src={
            slide.backgroundImage
            || getImg(
              slide.image,
            )
          }

          alt=""

          style={{
            opacity:
              slide.imageOpacity
              || 1,

            borderRadius:
              `${
                slide.imageRadius
                || 0
              }px`,

            objectPosition:
              "center center",
          }}

          className="
            w-full
            h-full
            object-cover
            brightness-[0.88]
            contrast-[1.08]
            saturate-[1.12]
            scale-[1.02]
            transition-transform
            duration-[3000ms]
            hover:scale-105
          "
        />

        {/* OVERLAY */}

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-l
            from-transparent
            via-black/10
            to-black/40
          "
        />

        {/* GLASS CARD */}

        <div
          className="
            absolute
            bottom-10
            left-10
            right-10
            backdrop-blur-2xl
            bg-white/[0.06]
            border
            border-white/10
            rounded-[32px]
            p-7
            shadow-[0_20px_80px_rgba(0,0,0,0.45)]
          "
        >

          {/* TITLE */}

          <TextareaAutosize

            value={
              slide.title
            }

            onClick={() => {

              setSelectedElement(
                "title",
              );

              setActivePanel(
                "text",
              );
            }}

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
                  || 58
                }px`,

              fontWeight:
                slide.fontWeight
                || "900",

              textAlign:
                slide.textAlign
                || "left",

              color:
                slide.titleColor
                || "#ffffff",
            }}

            className={`
              bg-transparent
              outline-none
              resize-none
              border-none
              leading-[0.95]
              tracking-tight
              w-full
              overflow-hidden

              ${
                selectedElement ===
                "title"

                  ? `
                    ring-2
                    ring-cyan-500
                    rounded-2xl
                    p-2
                  `

                  : ""
              }
            `}
          />

          {/* SUBTEXT */}

          <p
            className="
              text-white
              text-sm
              mt-4
              leading-relaxed
              max-w-md
            "
          >
            Intelligent presentation
            generated with cinematic
            AI storytelling.
          </p>
        </div>
      </div>
    </div>
  );
}