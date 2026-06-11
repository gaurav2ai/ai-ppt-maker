"use client";

import { useEditorStore } from "@/app/lib/editor-store";

import TextRenderer from "../elements/text-renderer";
import UniversalToolbar from "../toolbar/universal-toolbar";

export default function SlideCanvas() {
  const {
    slides,
    activeSlideId,
  } = useEditorStore();

  const activeSlide =
    slides.find(
      (slide) =>
        slide.id ===
        activeSlideId,
    );

  if (!activeSlide)
    return null;

  return (
    <div
      className="
        relative
        w-full
        h-screen
        overflow-hidden
        bg-black
      "
      style={{
        background:
          activeSlide.background,
      }}
    >
    <UniversalToolbar />
      {activeSlide.elements.map(
        (element, index) => {
          switch (
            element.type
          ) {
            case "text":
              return (
                <TextRenderer
                  key={
                    element.id ||
                    index
                  }
                  element={
                    element
                  }
                />
              );

            default:
              return null;
          }
        },
      )}
    </div>
  );
}