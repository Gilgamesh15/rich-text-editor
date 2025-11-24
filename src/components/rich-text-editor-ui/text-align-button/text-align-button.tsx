"use client";

import React from "react";
import type {
  TextAlignVariant,
  UseTextAlignConfig
} from "@/components/rich-text-editor-ui/text-align-button";
import { useTextAlign } from "@/components/rich-text-editor-ui/text-align-button";
import { Button } from "@/components/ui/button";
import { AlignCenterIcon, LucideIcon } from "lucide-react";
import { AlignJustifyIcon } from "lucide-react";
import { AlignLeftIcon } from "lucide-react";
import { AlignRightIcon } from "lucide-react";
import { RichTextEditorButton } from "@/components/rich-text-editor-primitives/rich-text-editor-button";

const SHORTCUT_KEYS: Record<TextAlignVariant, string> = {
  left: "mod+shift+l",
  center: "mod+shift+e",
  right: "mod+shift+r",
  justify: "mod+shift+j"
};

export const ICONS: Record<TextAlignVariant, LucideIcon> = {
  left: AlignLeftIcon,
  center: AlignCenterIcon,
  right: AlignRightIcon,
  justify: AlignJustifyIcon
};

export const LABELS: Record<TextAlignVariant, string> = {
  left: "Align left",
  center: "Align center",
  right: "Align right",
  justify: "Align justify"
};

export const TextAlignButton = ({
  editor: providedEditor,
  hideWhenUnavailable = false,
  showShortcut = false,
  alignVariant,
  onExecute,
  onSuccess,
  onError,
  ...props
}: UseTextAlignConfig &
  React.ComponentProps<typeof Button> & {
    showShortcut?: boolean;
  }) => {
  const { isVisible, canToggle, isActive, handleToggle } = useTextAlign({
    editor: providedEditor,
    hideWhenUnavailable,
    alignVariant,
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
      icon={ICONS[alignVariant]}
      tooltip={LABELS[alignVariant]}
      shortcutKeys={SHORTCUT_KEYS[alignVariant]}
      showShortcut={showShortcut}
      {...props}
    />
  );
};
