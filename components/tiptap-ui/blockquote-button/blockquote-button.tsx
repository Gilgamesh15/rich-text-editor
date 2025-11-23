"use client";

import React from "react";
import type { UseBlockquoteConfig } from "@/components/tiptap-ui/blockquote-button";
import { useBlockquote } from "@/components/tiptap-ui/blockquote-button";
import type { Button } from "@/components/ui/button";
import { QuoteIcon } from "lucide-react";
import { RichTextEditorButton } from "@/components/rich-text-editor-primitives/rich-text-editor-button";
import { useTiptapEditor } from "@/hooks/use-tiptap-editor";

const SHORTCUT_KEY = "mod+shift+b";
const ICON = QuoteIcon;
const TOOLTIP = "Blockquote";
const TEXT = undefined;

export const BlockquoteButton = ({
  editor: providedEditor,
  hideWhenUnavailable = false,
  onExecute,
  onSuccess,
  onError,
  showShortcut = false,
  ...props
}: UseBlockquoteConfig &
  React.ComponentProps<typeof Button> & {
    showShortcut?: boolean;
  }) => {
  const { editor } = useTiptapEditor(providedEditor);
  const { isVisible, canToggle, isActive, handleToggle } = useBlockquote({
    hideWhenUnavailable,
    editor,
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
      text={TEXT}
      shortcutKeys={SHORTCUT_KEY}
      showShortcut={showShortcut}
      {...props}
    />
  );
};
