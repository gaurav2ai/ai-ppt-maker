"use client";

import {
  useEffect,
  useState,
} from "react";

import Link from "next/link";

import {
  MoreVertical,
  Clock3,
  PenSquare,
} from "lucide-react";

import {
  motion,
} from "framer-motion";

import {
  useUser,
} from "@clerk/nextjs";

import {
  getPresentations,
} from "@/app/actions/get-presentations";

export default function PresentationGrid() {

  const { user } =
    useUser();

  const [
    presentations,
    setPresentations,
  ] = useState<any[]>(
    [],
  );

  const [loading,
    setLoading,
  ] = useState(true);

  useEffect(() => {

    const fetchData =
      async () => {

        if (!user)
          return;

        try {

          const data =
            await getPresentations(
              user.id,
            );

          setPresentations(
            data || [],
          );

        } catch (error) {

          console.log(
            error,
          );

        } finally {

          setLoading(
            false,
          );
        }
      };

    fetchData();

  }, [user]);

  return (
    <section
      className="
        px-6
        pb-28
      "
    >

      <div
        className="
          max-w-7xl
          mx-auto
        "
      >

        {/* HEADER */}

        <div
          className="
            flex
            items-center
            justify-between
            mb-10
          "
        >

          <div>

            <p
              className="
                text-sm
                uppercase
                tracking-[0.3em]
                text-blue-400
                mb-3
                font-bold
              "
            >
              Workspace
            </p>

            <h2
              className="
                text-4xl
                font-black
                tracking-tight
              "
            >
              Your Presentations
            </h2>
          </div>

          <button
            className="
              hidden
              md:flex
              items-center
              gap-2
              border
              border-white/10
              bg-white/[0.03]
              backdrop-blur-xl
              px-5
              py-3
              rounded-2xl
              text-sm
              font-semibold
              text-zinc-300
              hover:bg-white/[0.05]
              transition-all
            "
          >
            View All
          </button>
        </div>

        {/* LOADING */}

        {loading && (

          <div
            className="
              text-zinc-500
              text-lg
            "
          >
            Loading
            presentations...
          </div>
        )}

        {/* EMPTY */}

        {!loading &&
          presentations.length ===
            0 && (

          <div
            className="
              border
              border-white/10
              rounded-[32px]
              bg-white/[0.03]
              backdrop-blur-2xl
              p-16
              text-center
            "
          >

            <h3
              className="
                text-3xl
                font-black
                mb-4
              "
            >
              No Presentations
              Yet
            </h3>

            <p
              className="
                text-zinc-500
                max-w-md
                mx-auto
              "
            >
              Generate your
              first AI-powered
              presentation to
              see it here.
            </p>
          </div>
        )}

        {/* GRID */}

        <div
          className="
            grid
            sm:grid-cols-2
            xl:grid-cols-3
            gap-8
          "
        >

          {presentations.map(
            (
              item,
              index,
            ) => (

              <motion.div
                key={item.id}

                initial={{
                  opacity: 0,
                  y: 20,
                }}

                whileInView={{
                  opacity: 1,
                  y: 0,
                }}

                transition={{
                  delay:
                    index * 0.08,
                  duration: 0.5,
                }}

                viewport={{
                  once: true,
                }}

                whileHover={{
                  y: -8,
                }}

                className="
                  group
                  relative
                "
              >

                {/* CARD */}

                <div
                  className="
                    overflow-hidden
                    rounded-[32px]
                    border
                    border-white/10
                    bg-white/[0.03]
                    backdrop-blur-2xl
                    shadow-[0_30px_100px_rgba(0,0,0,0.45)]
                  "
                >

                  {/* IMAGE */}

                  <div
                    className="
                      relative
                      aspect-[16/10]
                      overflow-hidden
                    "
                  >

                    <img
                      src={
                        item
                          .slides?.[0]
                          ?.image
                      }
                      alt={
                        item.title
                      }
                      className="
                        w-full
                        h-full
                        object-cover
                        transition-transform
                        duration-700
                        group-hover:scale-110
                      "
                    />

                    {/* OVERLAY */}

                    <div
                      className="
                        absolute
                        inset-0
                        bg-black/30
                      "
                    />

                    {/* ACTIONS */}

                    <div
                      className="
                        absolute
                        top-4
                        right-4
                        flex
                        items-center
                        gap-2
                      "
                    >

                      <button
                        className="
                          w-11
                          h-11
                          rounded-2xl
                          bg-black/40
                          backdrop-blur-xl
                          border
                          border-white/10
                          flex
                          items-center
                          justify-center
                        "
                      >

                        <MoreVertical
                          size={18}
                        />
                      </button>
                    </div>

                    {/* EDIT */}

                    <Link
                      href={`/editor/${item.id}`}
                      className="
                        absolute
                        bottom-4
                        right-4
                        flex
                        items-center
                        gap-2
                        px-4
                        py-3
                        rounded-2xl
                        bg-white
                        text-black
                        font-bold
                        opacity-0
                        group-hover:opacity-100
                        transition-all
                      "
                    >

                      <PenSquare
                        size={16}
                      />

                      Edit
                    </Link>
                  </div>

                  {/* CONTENT */}

                  <div
                    className="
                      p-6
                    "
                  >

                    <h3
                      className="
                        text-2xl
                        font-black
                        leading-tight
                      "
                    >
                      {
                        item.title
                      }
                    </h3>

                    <div
                      className="
                        mt-5
                        flex
                        items-center
                        gap-2
                        text-zinc-500
                        text-sm
                      "
                    >

                      <Clock3
                        size={15}
                      />

                      {
                        new Date(
                          item.created_at,
                        ).toLocaleDateString()
                      }
                    </div>
                  </div>
                </div>
              </motion.div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}