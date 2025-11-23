"use client";

import { EditorContent, EditorContext, useEditor } from "@tiptap/react";
import { HeadingButton } from "@/components/tiptap-ui/heading-dropdown-menu";
import { ImageUploadButton } from "@/components/tiptap-ui/image-upload-button";
import { ListDropdownMenu } from "@/components/tiptap-ui/list-dropdown-menu";
import { BlockquoteButton } from "@/components/tiptap-ui/blockquote-button";
import { CodeBlockButton } from "@/components/tiptap-ui/code-block-button";
import { LinkPopover } from "@/components/tiptap-ui/link-popover";
import { MarkButton } from "@/components/tiptap-ui/mark-button";
import { TextAlignButton } from "@/components/tiptap-ui/text-align-button";
import { UndoRedoButton } from "@/components/tiptap-ui/undo-redo-button";
import { ThemeToggle } from "@/components/tiptap-templates/simple/theme-toggle";
import { cn } from "@/components/utils";
import { RICH_TEXT_EDITOR_EXTENSIONS } from "./extensions";
import { ButtonGroup, ButtonGroupSeparator } from "./ui/button-group";
import { useIsMobile } from "@/hooks/use-mobile";
import type { Content, Editor, JSONContent } from "@tiptap/core";
import { useTiptapEditor } from "@/hooks/use-tiptap-editor";

interface RichTextEditorProps {
  defaultValue?: Content;
  onValueChange?: (value: JSONContent) => void;
}

const RichTextEditor = ({
  defaultValue,
  onValueChange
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
      <div className="w-full h-full flex flex-col border min-[h-30vh]">
        <EditorToolbar />

        <EditorContent
          editor={editor}
          role="presentation"
          className="max-w-[648px] py-12 w-full h-full flex flex-col flex-1 mx-auto my-0"
        />
      </div>
    </EditorContext.Provider>
  );
};

const EditorToolbar = ({
  editor: providedEditor
}: {
  editor?: Editor | null;
}) => {
  const { editor } = useTiptapEditor(providedEditor);
  const isMobile = useIsMobile();

  return (
    <div
      className={cn(
        "max-h-fit h-fit flex-1 overflow-x-auto flex items-center bg-sidebar max-w-screen z-50 py-2",
        isMobile && "fixed bottom-[env(safe-area-inset-bottom,0px)] left-0"
      )}
    >
      <ButtonGroup className="w-fit mx-auto px-2">
        <ButtonGroup>
          <UndoRedoButton editor={editor} action="undo" />
          <UndoRedoButton editor={editor} action="redo" />
        </ButtonGroup>

        <ButtonGroupSeparator />

        <ButtonGroup>
          <HeadingButton editor={editor} />
          <ListDropdownMenu editor={editor} />
          <BlockquoteButton editor={editor} />
          <CodeBlockButton editor={editor} />
        </ButtonGroup>

        <ButtonGroupSeparator />

        <ButtonGroup>
          <MarkButton editor={editor} markVariant="bold" />
          <MarkButton editor={editor} markVariant="italic" />
          <MarkButton editor={editor} markVariant="strike" />
          <MarkButton editor={editor} markVariant="code" />
          <MarkButton editor={editor} markVariant="underline" />
          <LinkPopover />
        </ButtonGroup>

        <ButtonGroupSeparator />

        <ButtonGroup>
          <MarkButton editor={editor} markVariant="superscript" />
          <MarkButton editor={editor} markVariant="subscript" />
        </ButtonGroup>

        <ButtonGroupSeparator />

        <ButtonGroup>
          <TextAlignButton editor={editor} alignVariant="left" />
          <TextAlignButton editor={editor} alignVariant="center" />
          <TextAlignButton editor={editor} alignVariant="right" />
          <TextAlignButton editor={editor} alignVariant="justify" />
        </ButtonGroup>

        <ButtonGroupSeparator />

        <ButtonGroup>
          <ImageUploadButton editor={editor} />
        </ButtonGroup>

        <ButtonGroup>
          <ThemeToggle />
        </ButtonGroup>
      </ButtonGroup>
    </div>
  );
};

export { RichTextEditor };
