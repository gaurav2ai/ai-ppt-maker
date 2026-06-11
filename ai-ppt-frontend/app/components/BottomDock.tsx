"use client";

import {
  LayoutDashboard,
  Type,
  Image as ImageIcon,
  Palette,
  Layers3,
} from "lucide-react";
import { motion } from "framer-motion";

import { PanelType } from "../lib/panel-types";

type Props = {
  activePanel: PanelType;
  setActivePanel: (value: PanelType) => void;
};

export default function BottomDock({
  activePanel,
  setActivePanel,
}: Props) {
  const items = [
    {
      id: "layout",
      label: "Layout",
      icon: LayoutDashboard,
    },
    {
      id: "text",
      label: "Text",
      icon: Type,
    },
    {
      id: "image",
      label: "Image",
      icon: ImageIcon,
    },
    {
      id: "theme",
      label: "Theme",
      icon: Palette,
    },
    {
      id: "slides",
      label: "Slides",
      icon: Layers3,
    },
  ];

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className="
        fixed
        bottom-5
        left-1/2
        -translate-x-1/2
        z-[100]
      "
    >
      <div
        className="
          flex
          items-center
          gap-2
          px-2
          py-2

          rounded-2xl

          bg-[#18181B]
          border
          border-[#2A2A2E]

          shadow-[0_20px_80px_rgba(0,0,0,0.55)]
        "
      >
        {items.map((item) => {
          const Icon = item.icon;
          const isActive =
            activePanel === item.id;

          return (
            <button
              key={item.id}
              onClick={() =>
                setActivePanel(
                  item.id as PanelType,
                )
              }
              className={`
                h-14
                min-w-[88px]
                px-4

                rounded-xl

                flex
                flex-col
                items-center
                justify-center
                gap-1

                transition-all
                duration-200

                ${
                  isActive
                    ? `
                      bg-[#2A2A2E]
                      text-white
                      border
                      border-[#3A3A42]
                    `
                    : `
                      text-zinc-500
                      hover:bg-[#232326]
                      hover:text-zinc-200
                    `
                }
              `}
            >
              <Icon size={18} />

              <span
                className="
                  text-[10px]
                  font-semibold
                  tracking-wide
                "
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}