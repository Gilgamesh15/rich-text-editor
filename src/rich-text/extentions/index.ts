import { StarterKit } from "@tiptap/starter-kit";
import { Image } from "@tiptap/extension-image";
import { TaskItem, TaskList } from "@tiptap/extension-list";
import { TextAlign } from "@tiptap/extension-text-align";
import { Typography } from "@tiptap/extension-typography";
import { Highlight } from "@tiptap/extension-highlight";
import { Subscript } from "@tiptap/extension-subscript";
import { Superscript } from "@tiptap/extension-superscript";
import { Placeholder, Selection } from "@tiptap/extensions";
import { Emoji } from "@tiptap/extension-emoji";

import HorizontalRule from "./horizontal-rule-extension";
import ImageUploadNode from "./image-upload-extension";

export const RICH_TEXT_EDITOR_EXTENSIONS = [
  StarterKit.configure({
    horizontalRule: false,
    link: {
      openOnClick: false,
      enableClickSelection: true
    }
  }),
  Emoji.configure({
    enableEmoticons: true
  }),
  HorizontalRule,
  TextAlign.configure({ types: ["heading", "paragraph"] }),
  TaskList,
  TaskItem.configure({ nested: true }),
  Highlight.configure({ multicolor: true }),
  Image,
  Typography,
  Superscript,
  Subscript,
  Selection,
  Placeholder.configure({
    placeholder: "Start typing..."
  }),
  ImageUploadNode.configure({
    maxSize: 5 * 1024 * 1024,
    maxFiles: 3,
    onError: (error) => console.error("Upload failed:", error)
  })
];
