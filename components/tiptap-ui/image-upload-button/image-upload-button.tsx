"use client";

import React from "react";
import { useTiptapEditor } from "@/hooks/use-tiptap-editor";
import type { UseImageUploadConfig } from "@/components/tiptap-ui/image-upload-button";
import { useImageUpload } from "@/components/tiptap-ui/image-upload-button";
import { Button } from "@/components/ui/button";
import { ImagePlusIcon } from "lucide-react";
import { RichTextEditorButton } from "@/components/rich-text-editor-primitives/rich-text-editor-button";

const SHORTCUT_KEY = "mod+shift+i";
const ICON = ImagePlusIcon;
const TOOLTIP = "Insert Image";
const TEXT = "Add";

export const ImageUploadButton = ({
  editor: providedEditor,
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
  const { editor } = useTiptapEditor(providedEditor);
  const { isVisible, canToggle, isActive, handleToggle } = useImageUpload({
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
