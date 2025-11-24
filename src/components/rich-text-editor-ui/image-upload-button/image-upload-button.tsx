"use client";

import React from "react";
import type { UseImageUploadConfig } from "@/components/rich-text-editor-ui/image-upload-button";
import { useImageUpload } from "@/components/rich-text-editor-ui/image-upload-button";
import { Button } from "@/components/ui/button";
import { ImagePlusIcon } from "lucide-react";
import { RichTextEditorButton } from "@/components/rich-text-editor-primitives/rich-text-editor-button";

const SHORTCUT_KEY = "mod+shift+i";
const ICON = ImagePlusIcon;
const TOOLTIP = "Insert Image";
const TEXT = "Add";

export const ImageUploadButton = ({
  hideWhenUnavailable = false,
  onExecute,
  onSuccess,
  onError,
  showShortcut = false,
  ...props
}: UseImageUploadConfig &
  React.ComponentProps<typeof Button> & {
    showShortcut?: boolean;
  }) => {
  const { isVisible, canInsert, isActive, handleInsert } = useImageUpload({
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
      disabled={!canInsert}
      onClick={handleInsert}
      icon={ICON}
      tooltip={TOOLTIP}
      shortcutKeys={SHORTCUT_KEY}
      text={TEXT}
      showShortcut={showShortcut}
      {...props}
    />
  );
};
