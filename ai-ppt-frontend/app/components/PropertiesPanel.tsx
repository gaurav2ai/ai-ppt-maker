"use client";

import {
  Slide,
} from "../lib/types";

type Props = {

  slide: Slide;

  updateSlide: (
    field: keyof Slide,
    value: any,
  ) => void;
};

export default function
PropertiesPanel({

  slide,

  updateSlide,

}: Props) {

  return (
    <div
      className="
        w-[320px]
        shrink-0
        border-l
        border-white/5
        bg-[#090909]
        p-5
        overflow-y-auto
      "
    >

      {/* TITLE */}

      <div className="mb-8">

        <p
          className="
            text-xs
            uppercase
            tracking-[0.3em]
            text-zinc-500
            font-black
            mb-2
          "
        >
          Properties
        </p>

        <h2
          className="
            text-2xl
            font-black
            tracking-tight
          "
        >
          Design
        </h2>
      </div>

      {/* IMAGE SETTINGS */}

      <div
        className="
          mb-8
          space-y-5
        "
      >

        <div>

          <label
            className="
              text-sm
              text-zinc-400
              block
              mb-2
            "
          >
            Background Image
          </label>

          <input
            type="text"

            defaultValue={
              slide.image || ""
            }

            onBlur={(e) =>
              updateSlide(
                "image",
                e.target.value,
              )
            }

            className="
              w-full
              bg-white/5
              border
              border-white/10
              rounded-xl
              px-4
              py-3
              text-sm
              outline-none
            "
          />
        </div>

        {/* IMAGE RADIUS */}

        <div>

          <label
            className="
              text-sm
              text-zinc-400
              block
              mb-2
            "
          >
            Image Radius
          </label>

          <input
            type="range"

            min="0"

            max="80"

            value={
              slide.imageRadius || 0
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

        {/* IMAGE OPACITY */}

        <div>

          <label
            className="
              text-sm
              text-zinc-400
              block
              mb-2
            "
          >
            Image Opacity
          </label>

          <input
            type="range"

            min="0.1"

            max="1"

            step="0.1"

            value={
              slide.imageOpacity || 1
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
      </div>

      {/* COLORS */}

      <div
        className="
          space-y-5
        "
      >

        <div>

          <label
            className="
              text-sm
              text-zinc-400
              block
              mb-2
            "
          >
            Background Color
          </label>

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
              w-full
              h-14
              rounded-xl
              bg-transparent
              border-none
              cursor-pointer
            "
          />
        </div>
      </div>
    </div>
  );
}