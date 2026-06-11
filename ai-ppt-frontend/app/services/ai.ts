import { Slide } from "../lib/types";
import { makeSlideId } from "../lib/helpers";

const API_URL =
  process.env
    .NEXT_PUBLIC_API_URL ??
  "http://localhost:8000";

export const generateSlides =
  async (
    topic: string,
  ): Promise<Slide[]> => {

    try {

      const res =
        await fetch(
          `${API_URL}/generate`,
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              topic,
            }),
          },
        );

      if (!res.ok) {
        throw new Error(
          "Failed to generate slides",
        );
      }

      const data =
        await res.json();

      if (!data.slides) {
        return [];
      }

      return data.slides.map(
        (
          slide: Omit<
            Slide,
            "id"
          >,
        ) => ({
          ...slide,
          id: makeSlideId(),
        }),
      );

    } catch (error) {

      console.error(
        "AI Generation Error:",
        error,
      );

      return [];
    }
  };