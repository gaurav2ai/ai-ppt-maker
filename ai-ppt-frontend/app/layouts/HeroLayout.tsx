// ============================
// HERO LAYOUT FINAL FIXED
// ============================

"use client";

import TextareaAutosize from "react-textarea-autosize";

import { Slide } from "../lib/types";
import { getImg } from "../lib/helpers";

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

export default function HeroLayout({
  slide,
  updateSlide,
  selectedElement,
  setSelectedElement,
  setActivePanel,
}: Props) {

  return (
    <div
      className="
        relative
        w-full
        h-full
        overflow-hidden
      "
    >

      {/* IMAGE */}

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
          absolute
          inset-0
          overflow-hidden
          transition-all
          duration-300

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

        style={{
          borderRadius:
            `${
              slide.imageRadius
              || 0
            }px`,
        }}
      >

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

            objectPosition:
              "center 20%",
          }}

          className="
            w-full
            h-full
            object-cover
            brightness-[0.82]
            contrast-[1.08]
            saturate-[1.15]
            scale-[1.02]
            transition-transform
            duration-[3000ms]
            hover:scale-105
          "
        />
      </div>

      {/* OVERLAY */}

      <div
        className="
          absolute
          inset-0
          bg-gradient-to-r
          from-black/85
          via-black/55
          to-black/20
        "
      />

      {/* CONTENT */}

      <div
        className="
          relative
          z-10
          h-full
          max-w-[760px]
          flex
          flex-col
          justify-center
          px-20
        "
      >

        {/* TITLE */}

        <div

          onClick={() => {

            setSelectedElement(
              "title",
            );

            setActivePanel(
              "text",
            );
          }}

          className={`
            mb-8
            rounded-2xl
            transition-all

            ${
              selectedElement ===
              "title"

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
              color:
                slide.titleColor
                || "#ffffff",

              textAlign:
                slide.textAlign
                || "left",

              fontWeight:
                slide.fontWeight
                || "900",

              fontSize:
                `${
                  slide.titleSize
                  || 72
                }px`,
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
            "
          />
        </div>

        {/* POINTS */}

        <div
          className="
            space-y-5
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
                    color:
                      slide.textColor
                      || "#f4f4f5",

                    textAlign:
                      slide.textAlign
                      || "left",

                    fontWeight:
                      slide.fontWeight
                      || "normal",

                    fontSize:
                      `${
                        slide.fontSize
                        || 24
                      }px`,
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
    </div>
  );
}