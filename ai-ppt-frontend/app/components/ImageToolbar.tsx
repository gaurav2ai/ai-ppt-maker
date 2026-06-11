"use client";

type Props = {

  image: string;

  updateSlide: (
    field: any,
    value: any,
  ) => void;

  currentRadius?: number;

  currentOpacity?: number;
};

export default function
ImageToolbar({

  image,

  updateSlide,

  currentRadius,

  currentOpacity,

}: Props) {

  return (
    <div
      className="
        absolute
        top-6
        right-6
        z-50
        flex
        flex-col
        gap-4
        p-4
        rounded-2xl
        bg-black/60
        border
        border-white/10
        backdrop-blur-2xl
        w-[260px]
      "
    >

      {/* IMAGE URL */}

      <input
        type="text"

        defaultValue={image}

        placeholder="Paste image URL..."

        onBlur={(e) =>
          updateSlide(
            "image",
            e.target.value,
          )
        }

        className="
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

      {/* RADIUS */}

      <div>

        <p
          className="
            text-xs
            mb-2
            text-zinc-400
          "
        >
          Border Radius
        </p>

        <input
          type="range"

          min="0"

          max="80"

          value={
            currentRadius || 0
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

      {/* OPACITY */}

      <div>

        <p
          className="
            text-xs
            mb-2
            text-zinc-400
          "
        >
          Opacity
        </p>

        <input
          type="range"

          min="0.1"

          max="1"

          step="0.1"

          value={
            currentOpacity || 1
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
  );
}