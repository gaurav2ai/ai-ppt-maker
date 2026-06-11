"use client";

import { useState } from "react";

import Link from "next/link";

import {
  UserButton,
  useUser,
} from "@clerk/nextjs";

import {
  ArrowRight,
  Menu,
  X,
} from "lucide-react";

export default function LandingNavbar() {

  const [mobileMenu,
    setMobileMenu,
  ] = useState(false);

  const { user } =
    useUser();

  return (
    <header
      className="
        fixed
        top-0
        left-0
        right-0
        z-50
        px-4
        sm:px-6
        py-5
      "
    >

      {/* MAIN NAVBAR */}

      <div
        className="
          max-w-7xl
          mx-auto
          flex
          items-center
          justify-between
          backdrop-blur-2xl
          bg-white/[0.03]
          border
          border-white/10
          rounded-full
          px-5
          sm:px-7
          py-4
          shadow-[0_10px_60px_rgba(0,0,0,0.35)]
        "
      >

        {/* LEFT */}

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
              w-10
              h-10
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
                tracking-tight
              "
            >
              Maker AI
            </h1>

            <p
              className="
                hidden
                sm:block
                text-xs
                text-zinc-500
              "
            >
              AI Presentation Platform
            </p>
          </div>
        </Link>

        {/* CENTER NAV */}

        <nav
          className="
            hidden
            lg:flex
            items-center
            gap-10
            text-sm
            text-zinc-400
            font-medium
          "
        >

          <Link
            href="/features"
            className="
              hover:text-white
              transition-colors
            "
          >
            Features
          </Link>

          <Link
            href="/templates"
            className="
              hover:text-white
              transition-colors
            "
          >
            Templates
          </Link>

          <Link
            href="/pricing"
            className="
              hover:text-white
              transition-colors
            "
          >
            Pricing
          </Link>
        </nav>

        {/* RIGHT */}

        <div
          className="
            flex
            items-center
            gap-3
          "
        >

          {/* DESKTOP AUTH */}

          {user ? (

            <>

              <Link
                href="/dashboard"
                className="
                  hidden
                  sm:flex
                  items-center
                  gap-2
                  bg-white
                  text-black
                  px-5
                  py-3
                  rounded-full
                  text-sm
                  font-bold
                  hover:scale-105
                  transition-transform
                "
              >
                Dashboard
              </Link>

              <div
                className="
                  hidden
                  sm:block
                "
              >
                <UserButton />
              </div>
            </>

          ) : (

            <>

              <Link
                href="/sign-in"
                className="
                  hidden
                  sm:flex
                  text-sm
                  text-zinc-400
                  hover:text-white
                  transition-colors
                "
              >
                Sign In
              </Link>

              <Link
                href="/sign-up"
                className="
                  hidden
                  sm:flex
                  items-center
                  gap-2
                  bg-white
                  text-black
                  px-5
                  py-3
                  rounded-full
                  text-sm
                  font-bold
                  hover:scale-105
                  transition-transform
                "
              >

                Start Creating

                <ArrowRight
                  size={16}
                />
              </Link>
            </>
          )}

          {/* MOBILE MENU BUTTON */}

          <button
            onClick={() =>
              setMobileMenu(
                !mobileMenu,
              )
            }
            className="
              lg:hidden
              w-11
              h-11
              rounded-2xl
              border
              border-white/10
              bg-white/[0.03]
              flex
              items-center
              justify-center
            "
          >

            {mobileMenu ? (

              <X size={20} />

            ) : (

              <Menu
                size={20}
              />
            )}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}

      {mobileMenu && (

        <div
          className="
            mt-4
            lg:hidden
            max-w-7xl
            mx-auto
            backdrop-blur-2xl
            bg-white/[0.03]
            border
            border-white/10
            rounded-[30px]
            p-6
            space-y-5
            shadow-[0_20px_80px_rgba(0,0,0,0.45)]
          "
        >

          <Link
            href="/features"
            className="
              block
              text-zinc-300
              hover:text-white
              transition-colors
            "
          >
            Features
          </Link>

          <Link
            href="/templates"
            className="
              block
              text-zinc-300
              hover:text-white
              transition-colors
            "
          >
            Templates
          </Link>

          <Link
            href="/pricing"
            className="
              block
              text-zinc-300
              hover:text-white
              transition-colors
            "
          >
            Pricing
          </Link>

          {user ? (

            <Link
              href="/dashboard"
              className="
                flex
                items-center
                justify-center
                bg-white
                text-black
                rounded-2xl
                py-4
                font-bold
                hover:scale-[1.02]
                transition-transform
              "
            >
              Dashboard
            </Link>

          ) : (

            <>

              <Link
                href="/sign-in"
                className="
                  block
                  text-zinc-300
                  hover:text-white
                  transition-colors
                "
              >
                Sign In
              </Link>

              <Link
                href="/sign-up"
                className="
                  flex
                  items-center
                  justify-center
                  bg-white
                  text-black
                  rounded-2xl
                  py-4
                  font-bold
                  hover:scale-[1.02]
                  transition-transform
                "
              >
                Start Creating
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}