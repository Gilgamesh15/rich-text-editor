import Document from "@tiptap/extension-document";
import Paragraph from "@tiptap/extension-paragraph";
import Link from "@tiptap/extension-link";
import { Image } from "@tiptap/extension-image";
import Text from "@tiptap/extension-text";
import Heading from "@tiptap/extension-heading";
import { UndoRedo } from "@tiptap/extensions";
import {
  BulletList,
  TaskItem,
  TaskList,
  OrderedList,
  ListItem,
  ListKeymap
} from "@tiptap/extension-list";
import { TextAlign } from "@tiptap/extension-text-align";
import Typography from "@tiptap/extension-typography";
import { Subscript } from "@tiptap/extension-subscript";
import { Superscript } from "@tiptap/extension-superscript";
import { Placeholder, Selection } from "@tiptap/extensions";
import Bold from "@tiptap/extension-bold";
import Italic from "@tiptap/extension-italic";
import Code from "@tiptap/extension-code";
import Strike from "@tiptap/extension-strike";
import Blockquote from "@tiptap/extension-blockquote";
import Underline from "@tiptap/extension-underline";
import CodeBlock from "@tiptap/extension-code-block";
import HardBreak from "@tiptap/extension-hard-break";
import { Dropcursor, Gapcursor, TrailingNode } from "@tiptap/extensions";

import HorizontalRule from "./horizontal-rule-extension";
import ImageUploadNode from "./image-upload-extension";

export const RICH_TEXT_EDITOR_EXTENSIONS = [
  Document,
  Text,
  Paragraph,
  UndoRedo,
  Link,
  Heading,
  BulletList,
  OrderedList,
  TaskList,
  Bold,
  Italic,
  Code,
  Strike,
  Underline,
  Blockquote,
  CodeBlock,
  HardBreak,
  ListItem,
  TaskItem.configure({ nested: true }),
  HorizontalRule,
  Dropcursor,
  Gapcursor,
  TrailingNode,
  ListKeymap,
  TextAlign.configure({ types: ["heading", "paragraph"] }),
  Image.configure({
    resize: {
      enabled: true,
      directions: ["top", "bottom", "left", "right"],
      minWidth: 50,
      minHeight: 50,
      alwaysPreserveAspectRatio: true
    }
  }),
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
