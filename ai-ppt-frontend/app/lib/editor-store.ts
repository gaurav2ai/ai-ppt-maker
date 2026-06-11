import { create } from "zustand";

import {
  Slide,
  SlideElement,
} from "@/app/lib/editor";

interface EditorStore {
  slides: Slide[];

  activeSlideId: string | null;

  selectedElementId:
    | string
    | null;

  setSelectedElement: (
    id: string,
  ) => void;

  updateElement: (
    id: string,
    updates: Partial<SlideElement>,
  ) => void;
}

export const useEditorStore =
  create<EditorStore>((set) => ({
    slides: [
      {
        id: "slide-1",

        background: "#111111",

        elements: [
          {
            id: "text-1",

            type: "text",

            x: 100,
            y: 100,

            width: 500,
            height: 100,

            content:
              "Hello Gaurav 🚀",

            styles: {
              fontSize: "64px",

              color: "#ffffff",

              fontWeight: "bold",
            },
          },
        ],
      },
    ],

    activeSlideId: "slide-1",

    selectedElementId: null,

    setSelectedElement: (id) =>
      set({
        selectedElementId: id,
      }),

    updateElement: (
      id,
      updates,
    ) =>
      set((state) => ({
        slides: state.slides.map(
          (slide) => ({
            ...slide,

            elements:
              slide.elements.map(
                (el) =>
                  el.id === id
                    ? {
                        ...el,

                        ...(updates as any),
                      }
                    : el,
              ),
          }),
        ),
      })),
  }));