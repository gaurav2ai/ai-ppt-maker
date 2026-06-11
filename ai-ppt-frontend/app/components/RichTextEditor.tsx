"use client";

import {
  useEditor,
  EditorContent,
} from "@tiptap/react";

import StarterKit
from "@tiptap/starter-kit";

import {
  TextStyle,
} from "@tiptap/extension-text-style";

import {
  Color,
} from "@tiptap/extension-color";

import Highlight
from "@tiptap/extension-highlight";

import TextAlign
from "@tiptap/extension-text-align";

import Underline
from "@tiptap/extension-underline";

type Props = {

  content: string;

  onChange: (
    value: string,
  ) => void;
};

export default function
RichTextEditor({

  content,

  onChange,

}: Props) {

  const editor =
    useEditor({

      extensions: [

        StarterKit,

        TextStyle,

        Color,

        Highlight,

        TextAlign.configure({

          types: [
            "heading",
            "paragraph",
          ],
        }),

        Underline,
      ],

      content,

      immediatelyRender:
        false,

      editorProps: {

        attributes: {

          class:
            "min-h-[120px] outline-none text-white leading-tight text-6xl font-black",
        },
      },

      onUpdate({
        editor,
      }) {

        onChange(
          editor.getHTML(),
        );
      },
    });

  if (!editor)
    return null;

  return (
    <div className="w-full">

      {/* CLEAN EDITOR */}

      <EditorContent
        editor={editor}
      />
    </div>
  );
}