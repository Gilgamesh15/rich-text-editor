"use client";

import React from "react";
import type { UseCodeBlockConfig } from "@/components/rich-text-editor-ui/code-block-button";
import { useCodeBlock } from "@/components/rich-text-editor-ui/code-block-button";
import { Button } from "@/components/ui/button";
import { RichTextEditorButton } from "@/components/rich-text-editor-primitives/rich-text-editor-button";
import { Code2Icon } from "lucide-react";

const SHORTCUT_KEY = "mod+alt+c";
const ICON = Code2Icon;
const TOOLTIP = "Code Block";
const TEXT = undefined;

export const CodeBlockButton = ({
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
  const { isVisible, canToggle, isActive, handleToggle } = useCodeBlock({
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
