"use client";

import Link from "next/link";

import {
  Check,
} from "lucide-react";

const plans = [
  {
    name: "Starter",

    price: "Free",

    desc:
      "Perfect for students and quick presentations.",

    features: [
      "10 AI presentations monthly",
      "Basic templates",
      "AI image generation",
      "PDF export",
      "Community support",
    ],

    button: "Get Started",

    highlight: false,
  },

  {
    name: "Pro",

    price: "$19",

    desc:
      "Built for creators, startups, and professionals.",

    features: [
      "Unlimited AI presentations",
      "Premium templates",
      "Advanced animations",
      "PPTX + PDF export",
      "Priority AI generation",
      "Cloud save system",
    ],

    button: "Start Pro",

    highlight: true,
  },

  {
    name: "Enterprise",

    price: "$99",

    desc:
      "For teams and large-scale AI presentation workflows.",

    features: [
      "Team collaboration",
      "Brand kits",
      "Custom AI workflows",
      "Admin dashboard",
      "API access",
      "Priority support",
    ],

    button: "Contact Sales",

    highlight: false,
  },
];

export default function PricingPage() {

  return (
    <main
      className="
        min-h-screen
        bg-black
        text-white
        px-6
        py-32
        overflow-hidden
      "
    >

      {/* HEADER */}

      <div
        className="
          max-w-5xl
          mx-auto
          text-center
          mb-24
        "
      >

        <p
          className="
            text-sm
            uppercase
            tracking-[0.3em]
            text-blue-400
            mb-5
            font-bold
          "
        >
          Pricing
        </p>

        <h1
          className="
            text-5xl
            md:text-7xl
            font-black
            tracking-tight
            leading-[0.95]
          "
        >
          Flexible Pricing
          for Every Creator
        </h1>

        <p
          className="
            mt-8
            text-zinc-400
            text-lg
            max-w-2xl
            mx-auto
            leading-relaxed
          "
        >
          Scale from personal AI
          presentations to full
          enterprise storytelling
          systems.
        </p>
      </div>

      {/* GRID */}

      <div
        className="
          max-w-7xl
          mx-auto
          grid
          lg:grid-cols-3
          gap-8
        "
      >

        {plans.map(
          (
            plan,
          ) => (

            <div
              key={plan.name}
              className={`
                relative
                rounded-[36px]
                border
                backdrop-blur-2xl
                p-10
                overflow-hidden

                ${
                  plan.highlight
                    ? `
                      border-blue-500/40
                      bg-blue-500/10
                      scale-[1.03]
                    `
                    : `
                      border-white/10
                      bg-white/[0.03]
                    `
                }
              `}
            >

              {plan.highlight && (

                <div
                  className="
                    absolute
                    top-5
                    right-5
                    text-xs
                    uppercase
                    tracking-[0.3em]
                    bg-blue-500
                    text-white
                    px-4
                    py-2
                    rounded-full
                    font-bold
                  "
                >
                  Popular
                </div>
              )}

              <h2
                className="
                  text-3xl
                  font-black
                "
              >
                {plan.name}
              </h2>

              <p
                className="
                  text-zinc-400
                  mt-4
                  leading-relaxed
                "
              >
                {plan.desc}
              </p>

              <div
                className="
                  mt-10
                  flex
                  items-end
                  gap-2
                "
              >

                <h3
                  className="
                    text-6xl
                    font-black
                    leading-none
                  "
                >
                  {plan.price}
                </h3>

                {plan.price !==
                  "Free" && (

                  <span
                    className="
                      text-zinc-500
                      mb-2
                    "
                  >
                    /month
                  </span>
                )}
              </div>

              {/* FEATURES */}

              <div
                className="
                  mt-10
                  space-y-5
                "
              >

                {plan.features.map(
                  (
                    feature,
                  ) => (

                    <div
                      key={feature}
                      className="
                        flex
                        items-start
                        gap-3
                      "
                    >

                      <div
                        className="
                          w-6
                          h-6
                          rounded-full
                          bg-blue-500/20
                          flex
                          items-center
                          justify-center
                          shrink-0
                        "
                      >

                        <Check
                          size={14}
                          className="
                            text-blue-400
                          "
                        />
                      </div>

                      <p
                        className="
                          text-zinc-300
                        "
                      >
                        {feature}
                      </p>
                    </div>
                  ),
                )}
              </div>

              {/* BUTTON */}

              <Link
                href="/sign-up"
                className={`
                  mt-12
                  flex
                  items-center
                  justify-center
                  rounded-2xl
                  py-4
                  font-bold
                  transition-all

                  ${
                    plan.highlight
                      ? `
                        bg-white
                        text-black
                      `
                      : `
                        border
                        border-white/10
                        bg-white/[0.03]
                        text-white
                      `
                  }
                `}
              >
                {plan.button}
              </Link>
            </div>
          ),
        )}
      </div>
    </main>
  );
}