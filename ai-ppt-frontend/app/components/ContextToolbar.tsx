"use client";

import {
  LayoutType,
  Slide,
  ThemeType,
} from "@/app/lib/types";

import {
  themes,
} from "@/app/lib/themes";

import {
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
} from "lucide-react";

import { PanelType } from "../lib/panel-types";

type Props = {
  activePanel: PanelType;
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
  slides: Slide[];
  setActiveSlide: (
    value: number,
  ) => void;
};

function ToolBtn({
  children,
  active = false,
  onClick,
}: any) {
  return (
    <button
      onClick={onClick}
      className={`
        h-11
        px-4
        rounded-xl
        border
        transition-all
        duration-200

        ${
          active
            ? `
              bg-[#2A2A2E]
              border-[#3A3A42]
              text-white
            `
            : `
              bg-[#18181B]
              border-[#2A2A2E]
              text-zinc-500
              hover:bg-[#232326]
              hover:text-zinc-200
            `
        }
      `}
    >
      {children}
    </button>
  );
}

export default function ContextToolbar({
  activePanel,
  slide,
  updateSlide,
  layout,
  setLayout,
  theme,
  setTheme,
  slides,
  setActiveSlide,
}: Props) {
  return (
    <div
      className="
        fixed
        bottom-24
        left-1/2
        -translate-x-1/2
        z-[95]
      "
    >
      <div
        className="
          min-w-[760px]
          px-4
          py-4
          rounded-2xl

          bg-[#111113]
          border
          border-[#232326]

          shadow-[0_20px_80px_rgba(0,0,0,0.55)]
        "
      >
        {/* TEXT */}
        {activePanel === "text" && (
          <div className="flex items-center gap-3 flex-wrap">
            <input
              type="range"
              min="32"
              max="120"
              value={slide.titleSize || 72}
              onChange={(e) =>
                updateSlide(
                  "titleSize",
                  Number(
                    e.target.value,
                  ),
                )
              }
              className="accent-white"
            />

            <input
              type="range"
              min="14"
              max="40"
              value={slide.fontSize || 24}
              onChange={(e) =>
                updateSlide(
                  "fontSize",
                  Number(
                    e.target.value,
                  ),
                )
              }
              className="accent-white"
            />

            <input
              type="color"
              value={
                slide.titleColor ||
                "#ffffff"
              }
              onChange={(e) =>
                updateSlide(
                  "titleColor",
                  e.target.value,
                )
              }
              className="
                w-11
                h-11
                rounded-xl
                border
                border-[#2A2A2E]
                bg-transparent
              "
            />

            <ToolBtn
              onClick={() =>
                updateSlide(
                  "textAlign",
                  "left",
                )
              }
            >
              <AlignLeft size={18} />
            </ToolBtn>

            <ToolBtn
              onClick={() =>
                updateSlide(
                  "textAlign",
                  "center",
                )
              }
            >
              <AlignCenter size={18} />
            </ToolBtn>

            <ToolBtn
              onClick={() =>
                updateSlide(
                  "textAlign",
                  "right",
                )
              }
            >
              <AlignRight size={18} />
            </ToolBtn>

            <ToolBtn
              active={
                slide.fontWeight ===
                "bold"
              }
              onClick={() =>
                updateSlide(
                  "fontWeight",
                  slide.fontWeight ===
                    "bold"
                    ? "normal"
                    : "bold",
                )
              }
            >
              <Bold size={18} />
            </ToolBtn>
          </div>
        )}

        {/* IMAGE */}
        {activePanel === "image" && (
          <div className="flex items-center gap-3 flex-wrap">
            <input
              type="text"
              placeholder="Image URL"
              value={
                slide.backgroundImage ||
                ""
              }
              onChange={(e) =>
                updateSlide(
                  "backgroundImage",
                  e.target.value,
                )
              }
              className="
                w-[360px]
                h-11
                px-4
                rounded-xl
                bg-[#18181B]
                border
                border-[#2A2A2E]
                text-white
                outline-none
              "
            />

            <input
              type="range"
              min="0"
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
              className="accent-white"
            />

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
              className="accent-white"
            />
          </div>
        )}

        {/* LAYOUT */}
        {activePanel === "layout" && (
          <div className="flex gap-3">
            {[
              "hero",
              "split",
              "centered",
            ].map((item) => (
              <ToolBtn
                key={item}
                active={
                  layout === item
                }
                onClick={() =>
                  setLayout(
                    item as LayoutType,
                  )
                }
              >
                {item}
              </ToolBtn>
            ))}
          </div>
        )}

        {/* THEME */}
        {activePanel === "theme" && (
          <div className="flex gap-3 flex-wrap">
            {Object.keys(themes).map(
              (item) => (
                <ToolBtn
                  key={item}
                  active={
                    theme === item
                  }
                  onClick={() =>
                    setTheme(
                      item as ThemeType,
                    )
                  }
                >
                  {item}
                </ToolBtn>
              ),
            )}
          </div>
        )}

        {/* SLIDES */}
        {activePanel === "slides" && (
          <div className="flex gap-3 overflow-x-auto">
            {slides.map(
              (_slide, index) => (
                <ToolBtn
                  key={index}
                  onClick={() =>
                    setActiveSlide(
                      index,
                    )
                  }
                >
                  Slide {index + 1}
                </ToolBtn>
              ),
            )}
          </div>
        )}
      </div>
    </div>
  );
}