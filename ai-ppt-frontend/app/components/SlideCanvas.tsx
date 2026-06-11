"use client";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import {
  LayoutType,
  Slide,
} from "../lib/types";

import HeroLayout from "../layouts/HeroLayout";
import SplitLayout from "../layouts/SplitLayout";
import CenteredLayout from "../layouts/CenteredLayout";

type Props = {
  slide: Slide;
  activeSlide: number;
  layout: LayoutType;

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

export default function SlideCanvas({
  slide,
  activeSlide,
  layout,
  updateSlide,
  setActivePanel,
  selectedElement,
  setSelectedElement,
}: Props) {
  const renderLayout = () => {
    switch (layout) {
      case "hero":
        return (
          <HeroLayout
            slide={slide}
            updateSlide={updateSlide}
            selectedElement={selectedElement}
            setSelectedElement={setSelectedElement}
            setActivePanel={setActivePanel}
          />
        );

      case "centered":
        return (
          <CenteredLayout
            slide={slide}
            updateSlide={updateSlide}
            selectedElement={selectedElement}
            setSelectedElement={setSelectedElement}
            setActivePanel={setActivePanel}
          />
        );

      default:
        return (
          <SplitLayout
            slide={slide}
            updateSlide={updateSlide}
            selectedElement={selectedElement}
            setSelectedElement={setSelectedElement}
            setActivePanel={setActivePanel}
          />
        );
    }
  };

  const bgType =
    slide.backgroundType || "dark";

  return (
    <div
      className="
        h-[calc(100vh-90px)]
        w-full
        overflow-hidden
        bg-gradient-to-br
        from-[#020617]
        via-[#0B1120]
        to-[#111827]
        flex
        items-center
        justify-center
        px-10
        pt-20
        pb-[240px]
        relative
      "
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={`${layout}-${activeSlide}`}
          initial={{
            opacity: 0,
            y: 20,
            scale: 0.97,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            y: -20,
            scale: 0.98,
          }}
          transition={{
            duration: 0.4,
          }}
          onClick={() =>
            setSelectedElement(
              "background",
            )
          }
          className={`
            relative
            w-full
            max-w-[1420px]
            aspect-[16/9]
            rounded-[28px]
            overflow-hidden
            border
            transition-all
            duration-300
            shadow-[0_45px_140px_rgba(0,0,0,0.65)]

            ${
              selectedElement ===
              "background"
                ? `
                  border-cyan-400/35
                  ring-4
                  ring-cyan-400/10
                `
                : `
                  border-white/[0.08]
                `
            }
          `}
        >
          {/* DARK */}
          {bgType === "dark" && (
            <div
              className="
                absolute
                inset-0
                bg-[#050506]
              "
            />
          )}

          {/* SOLID */}
          {bgType === "solid" && (
            <div
              className="
                absolute
                inset-0
              "
              style={{
                background:
                  slide.backgroundColor ||
                  "#111827",
              }}
            />
          )}

          {/* GRADIENT */}
          {bgType ===
            "gradient" && (
            <div
              className="
                absolute
                inset-0
              "
              style={{
                background: `linear-gradient(
                  ${
                    slide.gradientDirection ||
                    "135deg"
                  },
                  ${
                    slide.gradientFrom ||
                    "#1e3a8a"
                  },
                  ${
                    slide.gradientTo ||
                    "#06b6d4"
                  }
                )`,
              }}
            />
          )}

          {/* IMAGE */}
          {bgType ===
            "image" && (
            <img
              src={
                slide.backgroundImage ||
                slide.image
              }
              alt=""
              className="
                absolute
                inset-0
                w-full
                h-full
                object-cover
              "
              style={{
                opacity:
                  slide.imageOpacity ||
                  1,
              }}
            />
          )}

          {/* VIDEO */}
          {bgType ===
            "video" &&
            slide.backgroundVideo && (
              <video
                autoPlay
                muted
                loop
                playsInline
                className="
                  absolute
                  inset-0
                  w-full
                  h-full
                  object-cover
                "
              >
                <source
                  src={
                    slide.backgroundVideo
                  }
                />
              </video>
            )}

          <div
            className="
              absolute
              inset-0
              bg-gradient-to-br
              from-white/[0.03]
              via-transparent
              to-black/20
              pointer-events-none
            "
          />

          <div
            className="
              relative
              z-10
              w-full
              h-full
            "
          >
            {renderLayout()}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}