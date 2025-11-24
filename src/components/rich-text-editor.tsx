"use client";

import { EditorContent, EditorContext, useEditor } from "@tiptap/react";
import { HeadingButton } from "@/components/rich-text-editor-ui/heading-dropdown-menu";
import { ImageUploadButton } from "@/components/rich-text-editor-ui/image-upload-button";
import { ListDropdownMenu } from "@/components/rich-text-editor-ui/list-dropdown-menu";
import { BlockquoteButton } from "@/components/rich-text-editor-ui/blockquote-button";
import { CodeBlockButton } from "@/components/rich-text-editor-ui/code-block-button";
import { LinkPopover } from "@/components/rich-text-editor-ui/link-popover";
import { MarkButton } from "@/components/rich-text-editor-ui/mark-button";
import { TextAlignButton } from "@/components/rich-text-editor-ui/text-align-button";
import { UndoRedoButton } from "@/components/rich-text-editor-ui/undo-redo-button";
import { RICH_TEXT_EDITOR_EXTENSIONS } from "./extensions";
import { ButtonGroup, ButtonGroupSeparator } from "./ui/button-group";
import { useIsMobile } from "@/hooks/use-mobile";
import type { Content, JSONContent } from "@tiptap/core";
import { cn } from "@/lib/utils";

interface RichTextEditorProps {
  defaultValue?: Content;
  onValueChange?: (value: JSONContent | Node) => void;
  className?: string;
}

const RichTextEditor = ({
  defaultValue,
  onValueChange,
  className
}: RichTextEditorProps) => {
  const editor = useEditor({
    immediatelyRender: false,
    editorProps: {
      attributes: {
        autocomplete: "off",
        autocorrect: "off",
        autocapitalize: "off",
        "aria-label": "Main content area, start typing to enter text.",
        class: "rich-text"
      }
    },
    extensions: RICH_TEXT_EDITOR_EXTENSIONS,
    content: defaultValue,
    onUpdate: ({ editor }) => {
      onValueChange?.(editor.getJSON());
    }
  });

  return (
    <EditorContext.Provider value={{ editor }}>
      <div
        className={cn(
          "w-full h-full flex flex-col bg-background rounded-lg border border-border overflow-hidden",
          className
        )}
      >
        <EditorToolbar />

        <div className="flex-1 overflow-y-auto">
          <EditorContent
            editor={editor}
            role="presentation"
            className="prose prose-sm dark:prose-invert max-w-none w-full h-full px-6 sm:px-8 py-6 sm:py-8"
          />
        </div>
      </div>
    </EditorContext.Provider>
  );
};

const EditorToolbar = () => {
  const isMobile = useIsMobile();

  return (
    <>
      <div
        className={cn(
          "flex items-center border-b border-border bg-sidebar",
          isMobile
            ? "sticky bottom-0 p-2 gap-2 overflow-x-auto scrollbar-hide"
            : "p-3 gap-1"
        )}
      >
        <div
          className={cn(
            "flex items-center gap-1",
            isMobile ? "flex-nowrap" : "flex-wrap justify-center w-full"
          )}
        >
          <ButtonGroup className="w-fit">
            <UndoRedoButton action="undo" />
            <UndoRedoButton action="redo" />
          </ButtonGroup>

          {!isMobile && <ButtonGroupSeparator />}

          <ButtonGroup className="w-fit">
            <HeadingButton />
            <ListDropdownMenu />
            <BlockquoteButton />
            <CodeBlockButton />
          </ButtonGroup>

          {!isMobile && <ButtonGroupSeparator />}

          <ButtonGroup className="w-fit">
            <MarkButton markVariant="bold" />
            <MarkButton markVariant="italic" />
            <MarkButton markVariant="strike" />
            <MarkButton markVariant="code" />
            <MarkButton markVariant="underline" />
            <LinkPopover />
          </ButtonGroup>

          {!isMobile && <ButtonGroupSeparator />}

          <ButtonGroup className="w-fit">
            <MarkButton markVariant="superscript" />
            <MarkButton markVariant="subscript" />
          </ButtonGroup>

          {!isMobile && <ButtonGroupSeparator />}

          <ButtonGroup className="w-fit">
            <TextAlignButton alignVariant="left" />
            <TextAlignButton alignVariant="center" />
            <TextAlignButton alignVariant="right" />
            <TextAlignButton alignVariant="justify" />
          </ButtonGroup>

          {!isMobile && <ButtonGroupSeparator />}

          <ButtonGroup className="w-fit">
            <ImageUploadButton />
          </ButtonGroup>
        </div>
      </div>
      {isMobile && <div className="h-14" />}
    </>
  );
};

export { RichTextEditor };
