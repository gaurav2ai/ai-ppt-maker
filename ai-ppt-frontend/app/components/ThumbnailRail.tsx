"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp, ChevronDown, Images } from "lucide-react";

import { Slide } from "../lib/types";
import { getImg } from "../lib/helpers";

type Props = {
  slides: Slide[];
  activeSlide: number;
  setActiveSlide: (
    index: number,
  ) => void;
};

export default function ThumbnailRail({
  slides,
  activeSlide,
  setActiveSlide,
}: Props) {
  const [collapsed, setCollapsed] =
    useState(false);

  return (
    <div
      className="
        flex
        flex-col
        items-center
        gap-3
      "
    >
      {/* TOGGLE */}
      <button
        onClick={() =>
          setCollapsed(
            !collapsed,
          )
        }
        className="
          h-12
          px-5
          rounded-2xl
          flex
          items-center
          gap-3

          bg-black/70
          backdrop-blur-2xl
          border
          border-white/10

          text-zinc-300
          hover:text-white
          transition-all
        "
      >
        <Images size={18} />

        <span
          className="
            text-sm
            font-semibold
          "
        >
          Slides
        </span>

        {collapsed ? (
          <ChevronUp size={16} />
        ) : (
          <ChevronDown
            size={16}
          />
        )}
      </button>

      {/* THUMBNAILS */}
      <AnimatePresence>
        {!collapsed && (
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
              height: 0,
            }}
            animate={{
              opacity: 1,
              y: 0,
              height: "auto",
            }}
            exit={{
              opacity: 0,
              y: 20,
              height: 0,
            }}
            transition={{
              duration: 0.3,
            }}
            className="
              overflow-hidden
            "
          >
            <div
              className="
                px-4
                py-4
                rounded-[28px]

                bg-black/70
                backdrop-blur-2xl
                border
                border-white/10

                shadow-[0_20px_80px_rgba(0,0,0,0.45)]

                overflow-x-auto
                overflow-y-hidden
                max-w-[92vw]
              "
            >
              <div
                className="
                  flex
                  items-center
                  gap-4
                  min-w-max
                "
              >
                {slides.map(
                  (
                    slide,
                    index,
                  ) => (
                    <motion.button
                      key={
                        slide.id
                      }
                      whileHover={{
                        y: -4,
                        scale: 1.02,
                      }}
                      whileTap={{
                        scale: 0.98,
                      }}
                      onClick={() =>
                        setActiveSlide(
                          index,
                        )
                      }
                      className={`
                        relative
                        w-[190px]
                        h-[105px]
                        rounded-[20px]
                        overflow-hidden
                        shrink-0
                        border
                        transition-all
                        duration-300

                        ${
                          activeSlide ===
                          index
                            ? `
                              border-cyan-400/40
                              shadow-[0_0_40px_rgba(34,211,238,0.18)]
                            `
                            : `
                              border-white/10
                              hover:border-white/20
                            `
                        }
                      `}
                    >
                      <img
                        src={getImg(
                          slide.image,
                        )}
                        alt=""
                        className="
                          absolute
                          inset-0
                          w-full
                          h-full
                          object-cover
                          brightness-[0.75]
                        "
                      />

                      <div
                        className="
                          absolute
                          inset-0
                          bg-gradient-to-t
                          from-black
                          via-black/20
                          to-transparent
                        "
                      />

                      <div
                        className="
                          absolute
                          bottom-0
                          left-0
                          p-3
                          z-10
                          text-left
                        "
                      >
                        <p
                          className="
                            text-[9px]
                            uppercase
                            tracking-[0.22em]
                            text-zinc-400
                            mb-1
                            font-black
                          "
                        >
                          Slide{" "}
                          {index + 1}
                        </p>

                        <h3
                          className="
                            text-xs
                            font-bold
                            leading-tight
                            text-white
                            line-clamp-2
                          "
                        >
                          {slide.title?.replace(
                            /<[^>]*>/g,
                            "",
                          )}
                        </h3>
                      </div>

                      {activeSlide ===
                        index && (
                        <div
                          className="
                            absolute
                            bottom-0
                            left-0
                            w-full
                            h-[3px]
                            bg-cyan-400
                          "
                        />
                      )}
                    </motion.button>
                  ),
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}