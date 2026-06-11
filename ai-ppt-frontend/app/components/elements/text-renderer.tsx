"use client";

import {
  motion,
  useDragControls,
} from "framer-motion";

import {
  Resizable,
} from "re-resizable";

import {
  TextElement,
} from "@/app/lib/editor";

import {
  useEditorStore,
} from "@/app/lib/editor-store";

type Props = {
  element: TextElement;
};

export default function TextRenderer({
  element,
}: Props) {
  const dragControls =
    useDragControls();

  const {
    selectedElementId,

    setSelectedElement,

    updateElement,
  } = useEditorStore();

  const isSelected =
    selectedElementId ===
    element.id;

  return (
    <motion.div
      drag

      dragControls={
        dragControls
      }

      dragListener={false}

      dragMomentum={false}

      dragSnapToOrigin={false}

      onDragEnd={(_, info) =>
        updateElement(
          element.id,
          {
            x:
              element.x +
              info.offset.x,

            y:
              element.y +
              info.offset.y,
          } as any,
        )
      }

      style={{
        position: "absolute",

        x: element.x,

        y: element.y,

        userSelect: "none",
      }}
    >
      <Resizable
        size={{
          width: element.width,

          height: element.height,
        }}

        enable={{
          top: false,
          right: true,
          bottom: true,
          left: false,
          topRight: false,
          bottomRight: true,
          bottomLeft: false,
          topLeft: false,
        }}

        onResizeStop={(
          _e,
          _direction,
          ref,
        ) => {
          const newWidth =
            ref.offsetWidth;

          const scaleFactor =
            newWidth /
            element.width;

          const currentFont =
            parseInt(
              element.styles
                ?.fontSize || "64",
            );

          updateElement(
            element.id,
            {
              width: newWidth,

              height:
                ref.offsetHeight,

              styles: {
                ...element.styles,

                fontSize: `${
                  currentFont *
                  scaleFactor
                }px`,
              },
            } as any,
          );
        }}

        style={{
          border: isSelected
            ? "2px solid #3b82f6"
            : "2px solid transparent",

          padding: "12px",

          background:
            "transparent",

          position: "relative",
        }}
      >
        {/* DRAG HANDLE */}

        <div
          onPointerDown={(e) =>
            dragControls.start(
              e,
            )
          }
          className="
            absolute
            -top-3
            left-1/2
            -translate-x-1/2

            w-5
            h-5

            rounded-full

            bg-blue-500

            cursor-move

            z-50
          "
        />

        {/* EDITABLE TEXT */}

        <div
          contentEditable

          suppressContentEditableWarning

          onClick={() =>
            setSelectedElement(
              element.id,
            )
          }

          onBlur={(e) =>
            updateElement(
              element.id,
              {
                content:
                  e.currentTarget
                    .innerText,
              } as any,
            )
          }

          style={{
            width: "100%",

            height: "100%",

            outline: "none",

            cursor: "text",

            userSelect: "text",

            whiteSpace:
              "pre-wrap",

            fontSize:
              element.styles?.fontSize,

            color:
              element.styles?.color,

            fontWeight:
              element.styles
                ?.fontWeight,

            fontStyle:
              element.styles?.fontStyle,

            textDecoration:
              element.styles
                ?.textDecoration,

            textAlign:
              element.styles?.textAlign,
          }}
        >
          {element.content}
        </div>
      </Resizable>
    </motion.div>
  );
}