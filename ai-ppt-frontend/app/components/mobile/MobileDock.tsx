"use client";

import Link from "next/link";

import {
  Home,
  LayoutTemplate,
  Presentation,
  Wand2,
  Download,
} from "lucide-react";

const items = [
  {
    icon: Home,
    label: "Home",
    href: "/",
  },

  {
    icon: LayoutTemplate,
    label: "Templates",
    href: "/templates",
  },

  {
    icon: Presentation,
    label: "Slides",
    href: "/dashboard",
  },

  {
    icon: Wand2,
    label: "AI",
    href: "/editor/new",
  },

  {
    icon: Download,
    label: "Export",
    href: "/dashboard",
  },
];

export default function MobileDock() {

  return (
    <div
      className="
        fixed
        bottom-5
        left-1/2
        -translate-x-1/2
        z-50
        md:hidden
        w-[92%]
        max-w-md
        backdrop-blur-2xl
        bg-white/[0.05]
        border
        border-white/10
        rounded-[32px]
        px-3
        py-3
        shadow-[0_20px_80px_rgba(0,0,0,0.45)]
      "
    >

      <div
        className="
          flex
          items-center
          justify-between
        "
      >

        {items.map(
          (
            item,
          ) => {

            const Icon =
              item.icon;

            return (

              <Link
                key={
                  item.label
                }
                href={
                  item.href
                }
                className="
                  flex
                  flex-col
                  items-center
                  gap-2
                  text-zinc-400
                  hover:text-white
                  transition-colors
                  px-3
                  py-2
                "
              >

                <div
                  className="
                    w-11
                    h-11
                    rounded-2xl
                    bg-white/[0.03]
                    border
                    border-white/10
                    flex
                    items-center
                    justify-center
                  "
                >

                  <Icon
                    size={20}
                  />
                </div>

                <span
                  className="
                    text-[11px]
                    font-medium
                  "
                >
                  {
                    item.label
                  }
                </span>
              </Link>
            );
          },
        )}
      </div>
    </div>
  );
}