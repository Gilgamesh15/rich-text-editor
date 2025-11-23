"use client";

import React from "react";
import type { UseCodeBlockConfig } from "@/components/tiptap-ui/code-block-button";
import { useCodeBlock } from "@/components/tiptap-ui/code-block-button";
import { Button } from "@/components/ui/button";
import { RichTextEditorButton } from "@/components/rich-text-editor-primitives/rich-text-editor-button";
import { Code2Icon } from "lucide-react";
import { useTiptapEditor } from "@/hooks/use-tiptap-editor";

const SHORTCUT_KEY = "mod+alt+c";
const ICON = Code2Icon;
const TOOLTIP = "Code Block";
const TEXT = undefined;

export const CodeBlockButton = ({
  editor: providedEditor,
  hideWhenUnavailable = false,
  onExecute,
  onSuccess,
  onError,
  showShortcut = false,
  ...props
}: UseCodeBlockConfig &
  React.ComponentProps<typeof Button> & {
    showShortcut?: boolean;
  }) => {
  const { editor } = useTiptapEditor(providedEditor);
  const { isVisible, canToggle, isActive, handleToggle } = useCodeBlock({
    editor,
    hideWhenUnavailable,
    onExecute,
    onSuccess,
    onError
  });

  if (!isVisible) {
    return null;
  }

  return (
    <RichTextEditorButton
      isActive={isActive}
      disabled={!canToggle}
      onClick={handleToggle}
      icon={ICON}
      tooltip={TOOLTIP}
      shortcutKeys={SHORTCUT_KEY}
      text={TEXT}
      showShortcut={showShortcut}
      {...props}
    />
  );
};
