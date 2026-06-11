"use client";

import { use, useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import Navbar from "@/app/components/Navbar";
import ThumbnailRail from "@/app/components/ThumbnailRail";
import SlideCanvas from "@/app/components/SlideCanvas";
import BottomDock from "@/app/components/BottomDock";
import ContextToolbar from "@/app/components/ContextToolbar";

import { getPresentation } from "@/app/actions/get-presentation";
import { updatePresentation } from "@/app/actions/update-presentation";
import { savePresentation } from "@/app/actions/presentations";
import {
  getOrRefreshCredits,
  consumeCredit,
} from "@/app/actions/credits";

import { generateSlides } from "@/app/services/ai";

import {
  LayoutType,
  Slide,
  ThemeType,
} from "@/app/lib/types";

import { useUser } from "@clerk/nextjs";
import { PanelType } from "@/app/lib/panel-types";

export default function EditorPage({
  params,
}: {
  params: Promise<{
    id: string;
  }>;
}) {
  const router = useRouter();
  const { id: presentationId } = use(params);
  const { user } = useUser();

  const [slides, setSlides] =
    useState<Slide[]>([]);

  const [topic, setTopic] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [saving, setSaving] =
    useState(false);

  const [credits, setCredits] =
    useState(5);

  const [showCreditModal, setShowCreditModal] =
    useState(false);

  const [activeSlide, setActiveSlide] =
    useState(0);

  const [layout, setLayout] =
    useState<LayoutType>("hero");

  const [theme, setTheme] =
    useState<ThemeType>("dark");

  const [activePanel, setActivePanel] =
    useState<PanelType>("text");

  const [selectedElement, setSelectedElement] =
    useState<
      | "title"
      | "points"
      | "image"
      | "background"
    >("background");

  const [thumbnailsCollapsed] =
    useState(false);

  const [isGenerating, setIsGenerating] =
    useState(false);

  const currentSlide =
    slides[activeSlide];

  useEffect(() => {
    if (!user) return;

    (async () => {
      const data =
        await getOrRefreshCredits(user.id);

      setCredits(data.credits);
    })();
  }, [user]);

  useEffect(() => {
    if (presentationId === "new") return;

    (async () => {
      try {
        const data =
          await getPresentation(
            presentationId,
          );

        if (
          data &&
          data.slides?.length
        ) {
          setSlides(data.slides);
          setTopic(data.title || "");
          setActiveSlide(0);
        }
      } catch (err) {
        console.error(err);
      }
    })();
  }, [presentationId]);

  useEffect(() => {
    if (
      presentationId === "new" ||
      slides.length === 0 ||
      isGenerating
    ) {
      return;
    }

    const timer = setTimeout(
      async () => {
        setSaving(true);

        try {
          await updatePresentation(
            presentationId,
            slides,
            topic,
          );
        } finally {
          setSaving(false);
        }
      },
      1500,
    );

    return () =>
      clearTimeout(timer);
  }, [
    slides,
    topic,
    presentationId,
    isGenerating,
  ]);

  const updateSlide =
    useCallback(
      (
        field: keyof Slide,
        value: any,
      ) => {
        setSlides((prev) => {
          const updated = [...prev];

          if (
            !updated[activeSlide]
          ) {
            return prev;
          }

          updated[
            activeSlide
          ] = {
            ...updated[
              activeSlide
            ],
            [field]: value,
          };

          return updated;
        });
      },
      [activeSlide],
    );

  const handleGenerate =
    async () => {
      if (!topic.trim()) return;
      if (!user) return;

      setLoading(true);
      setIsGenerating(true);

      try {
        const currentCredits =
          await getOrRefreshCredits(
            user.id,
          );

        setCredits(
          currentCredits.credits,
        );

        if (
          currentCredits.credits <=
          0
        ) {
          setShowCreditModal(true);
          return;
        }

        const lockedTopic =
          topic;

        const result =
          await generateSlides(
            lockedTopic,
          );

        if (
          result?.length > 0
        ) {
          const updated =
            await consumeCredit(
              user.id,
            );

          setCredits(
            updated.credits,
          );

          const saved =
            await savePresentation({
              userId: user.id,
              title: lockedTopic,
              slides: result,
            });

          setSlides(result);
          setTopic(lockedTopic);
          setActiveSlide(0);

          router.push(
            `/editor/${saved.id}`,
          );
        }
      } catch (err) {
        console.error(err);
        alert(
          "AI generation failed. Please try again.",
        );
      } finally {
        setLoading(false);
        setTimeout(
          () =>
            setIsGenerating(false),
          1000,
        );
      }
    };

  return (
    <main className="h-screen w-screen flex flex-col bg-[#050506] text-zinc-100 overflow-hidden">
      <Navbar
        topic={topic}
        setTopic={setTopic}
        generateSlides={handleGenerate}
        loading={loading}
        saving={saving}
        layout={layout}
        setLayout={setLayout}
        theme={theme}
        setTheme={setTheme}
        credits={credits}
      />

      {showCreditModal && (
        <div className="fixed inset-0 z-[999] bg-black/70 backdrop-blur-md flex items-center justify-center px-4">
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0B1120] p-8 text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-cyan-500/20 flex items-center justify-center mb-6">
              <Sparkles
                size={34}
              />
            </div>

            <h2 className="text-2xl font-black mb-3">
              Credits Exhausted
            </h2>

            <p className="text-zinc-400 mb-8">
              You've used all
              credits.

              <br />
              <br />

              2 credits will
              be restored
              automatically.
            </p>

            <button
              onClick={() =>
                setShowCreditModal(
                  false,
                )
              }
              className="w-full py-4 rounded-2xl bg-cyan-500 font-black"
            >
              Got it
            </button>
          </div>
        </div>
      )}

      <div className="flex-1 relative overflow-hidden">
        {!currentSlide && (
          <div className="h-full flex flex-col items-center justify-center text-center">
            <div className="w-24 h-24 rounded-[30px] bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center mb-8">
              <Sparkles
                size={42}
              />
            </div>

            <h1 className="text-5xl font-black mb-4">
              AI Presentation Studio
            </h1>

            <button
              onClick={
                handleGenerate
              }
              className="px-8 py-4 rounded-2xl bg-white text-black font-black"
            >
              Generate Slides
            </button>
          </div>
        )}

        {currentSlide && (
          <>
            <div className="h-full pt-[100px]">
              <SlideCanvas
                slide={currentSlide}
                activeSlide={activeSlide}
                layout={layout}
                updateSlide={updateSlide}
                selectedElement={selectedElement}
                setSelectedElement={setSelectedElement}
                setActivePanel={setActivePanel}
              />
            </div>

            <div className="absolute top-1/2 left-0 w-full px-6 -translate-y-1/2 flex justify-between z-20 pointer-events-none">
              <button
                onClick={() =>
                  setActiveSlide(
                    Math.max(
                      activeSlide - 1,
                      0,
                    ),
                  )
                }
                className="pointer-events-auto w-14 h-14 rounded-2xl bg-black/60 border border-white/10"
              >
                <ChevronLeft />
              </button>

              <button
                onClick={() =>
                  setActiveSlide(
                    Math.min(
                      activeSlide + 1,
                      slides.length - 1,
                    ),
                  )
                }
                className="pointer-events-auto w-14 h-14 rounded-2xl bg-black/60 border border-white/10"
              >
                <ChevronRight />
              </button>
            </div>

            {!thumbnailsCollapsed && (
              <div className="fixed bottom-[190px] left-1/2 -translate-x-1/2 z-40">
                <ThumbnailRail
                  slides={slides}
                  activeSlide={activeSlide}
                  setActiveSlide={setActiveSlide}
                />
              </div>
            )}

            <ContextToolbar
              activePanel={activePanel}
              slide={currentSlide}
              updateSlide={updateSlide}
              layout={layout}
              setLayout={setLayout}
              theme={theme}
              setTheme={setTheme}
              slides={slides}
              setActiveSlide={setActiveSlide}
            />

            <BottomDock
              activePanel={activePanel}
              setActivePanel={setActivePanel}
            />
          </>
        )}
      </div>
    </main>
  );
}