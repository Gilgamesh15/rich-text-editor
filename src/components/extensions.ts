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
import { handleImageUpload } from "@/components/utils";
import { MAX_FILE_SIZE } from "./contants";
import HorizontalRule from "./rich-text-editor-node/horizontal-rule-node/horizontal-rule-node-extension";
import { ImageUploadNode } from "./rich-text-editor-node/image-upload-node";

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
    maxSize: MAX_FILE_SIZE,
    maxFiles: 3,
    upload: handleImageUpload,
    onError: (error) => console.error("Upload failed:", error)
  })
];
