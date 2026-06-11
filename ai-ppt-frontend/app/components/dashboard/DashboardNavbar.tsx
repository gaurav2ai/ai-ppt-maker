"use client";

import Link from "next/link";

import {
  Bell,
  Search,
  Plus,
} from "lucide-react";

import {
  UserButton,
} from "@clerk/nextjs";

export default function DashboardNavbar() {

  return (
    <header
      className="
        sticky
        top-0
        z-50
        backdrop-blur-2xl
        bg-black/40
        border-b
        border-white/5
      "
    >

      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          h-20
          flex
          items-center
          justify-between
          gap-6
        "
      >

        {/* LEFT */}

        <div
          className="
            flex
            items-center
            gap-10
          "
        >

          <Link
            href="/"
            className="
              flex
              items-center
              gap-3
            "
          >

            <div
              className="
                w-11
                h-11
                rounded-2xl
                bg-gradient-to-br
                from-blue-500
                to-indigo-600
                flex
                items-center
                justify-center
                font-black
                text-white
                shadow-[0_0_30px_rgba(59,130,246,0.45)]
              "
            >
              M
            </div>

            <div>

              <h1
                className="
                  text-lg
                  font-black
                "
              >
                Maker AI
              </h1>

              <p
                className="
                  text-xs
                  text-zinc-500
                "
              >
                Dashboard
              </p>
            </div>
          </Link>

          {/* SEARCH */}

          <div
            className="
              hidden
              lg:flex
              items-center
              gap-3
              w-[320px]
              px-4
              py-3
              rounded-2xl
              border
              border-white/10
              bg-white/[0.03]
            "
          >

            <Search
              size={18}
              className="
                text-zinc-500
              "
            />

            <input
              type="text"
              placeholder="Search presentations..."
              className="
                bg-transparent
                outline-none
                text-sm
                w-full
                placeholder:text-zinc-500
              "
            />
          </div>
        </div>

        {/* RIGHT */}

        <div
          className="
            flex
            items-center
            gap-4
          "
        >

          {/* CREATE */}

          <Link
            href="/editor/new"
            className="
              hidden
              sm:flex
              items-center
              gap-2
              bg-white
              text-black
              px-5
              py-3
              rounded-2xl
              text-sm
              font-bold
              hover:scale-105
              transition-transform
            "
          >

            <Plus size={18} />

            Create
          </Link>

          {/* BELL */}

          <button
            className="
              w-12
              h-12
              rounded-2xl
              border
              border-white/10
              bg-white/[0.03]
              flex
              items-center
              justify-center
            "
          >

            <Bell
              size={18}
            />
          </button>

          {/* USER */}

          <div
            className="
              scale-[1.1]
            "
          >
            <UserButton />
          </div>
        </div>
      </div>
    </header>
  );
}