"use client";

import Link from "next/link";

import {
  FaGithub,
  FaLinkedin,
  FaXTwitter,
} from "react-icons/fa6";

export default function Footer() {

  return (
    <footer
      className="
        relative
        border-t
        border-white/10
        px-6
        py-16
        overflow-hidden
      "
    >

      {/* BG GLOW */}

      <div
        className="
          absolute
          bottom-[-200px]
          left-1/2
          -translate-x-1/2
          w-[500px]
          h-[500px]
          rounded-full
          bg-blue-500/10
          blur-3xl
        "
      />

      <div
        className="
          relative
          z-10
          max-w-7xl
          mx-auto
          grid
          lg:grid-cols-4
          gap-14
        "
      >

        {/* BRAND */}

        <div>

          <div
            className="
              flex
              items-center
              gap-3
              mb-5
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

              <h3
                className="
                  text-xl
                  font-black
                "
              >
                Maker AI
              </h3>

              <p
                className="
                  text-zinc-500
                  text-sm
                "
              >
                AI Presentation Platform
              </p>
            </div>
          </div>

          <p
            className="
              text-zinc-400
              leading-relaxed
              max-w-sm
            "
          >
            Create cinematic
            AI-powered presentations
            with premium storytelling,
            intelligent layouts,
            visuals, and real-time
            editing.
          </p>

          {/* SOCIALS */}

          <div
            className="
              flex
              items-center
              gap-4
              mt-8
            "
          >

            {[

              FaGithub,
              FaXTwitter,
              FaLinkedin,

            ].map(
              (
                Icon,
                index,
              ) => (

                <button
                  key={index}
                  className="
                    w-11
                    h-11
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/[0.03]
                    backdrop-blur-xl
                    flex
                    items-center
                    justify-center
                    text-zinc-400
                    hover:text-white
                    hover:border-blue-500/30
                    transition-all
                  "
                >

                  <Icon
                    size={18}
                  />
                </button>
              ),
            )}
          </div>
        </div>

        {/* LINKS */}

        <div>

          <h4
            className="
              text-lg
              font-bold
              mb-6
            "
          >
            Product
          </h4>

          <div
            className="
              space-y-4
              text-zinc-400
            "
          >

            <Link
              href="/features"
              className="
                block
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
                hover:text-white
                transition-colors
              "
            >
              Pricing
            </Link>
          </div>
        </div>

        {/* COMPANY */}

        <div>

          <h4
            className="
              text-lg
              font-bold
              mb-6
            "
          >
            Company
          </h4>

          <div
            className="
              space-y-4
              text-zinc-400
            "
          >

            <Link
              href="/"
              className="
                block
                hover:text-white
                transition-colors
              "
            >
              About
            </Link>

            <Link
              href="/"
              className="
                block
                hover:text-white
                transition-colors
              "
            >
              Careers
            </Link>

            <Link
              href="/"
              className="
                block
                hover:text-white
                transition-colors
              "
            >
              Contact
            </Link>
          </div>
        </div>

        {/* NEWSLETTER */}

        <div>

          <h4
            className="
              text-lg
              font-bold
              mb-6
            "
          >
            Stay Updated
          </h4>

          <p
            className="
              text-zinc-400
              leading-relaxed
              mb-6
            "
          >
            Get AI presentation
            updates, templates,
            and product releases.
          </p>

          <div
            className="
              flex
              items-center
              gap-3
            "
          >

            <input
              type="email"
              placeholder="Email address"
              className="
                flex-1
                bg-white/[0.03]
                border
                border-white/10
                rounded-2xl
                px-5
                py-4
                outline-none
                text-sm
                placeholder:text-zinc-500
              "
            />

            <button
              className="
                bg-white
                text-black
                px-5
                py-4
                rounded-2xl
                font-bold
                hover:scale-105
                transition-transform
              "
            >
              Join
            </button>
          </div>
        </div>
      </div>

      {/* BOTTOM */}

      <div
        className="
          relative
          z-10
          max-w-7xl
          mx-auto
          border-t
          border-white/10
          mt-16
          pt-8
          flex
          flex-col
          md:flex-row
          items-center
          justify-between
          gap-4
          text-sm
          text-zinc-500
        "
      >

        <p>
          © 2026 Maker AI.
          All rights reserved.
        </p>

        <div
          className="
            flex
            items-center
            gap-6
          "
        >

          <Link
            href="/"
            className="
              hover:text-white
              transition-colors
            "
          >
            Privacy
          </Link>

          <Link
            href="/"
            className="
              hover:text-white
              transition-colors
            "
          >
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}