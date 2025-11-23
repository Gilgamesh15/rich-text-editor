"use client";

import React from "react";
import type { ChainedCommands } from "@tiptap/react";
import { type Editor } from "@tiptap/react";
import { useTiptapEditor } from "@/hooks/use-tiptap-editor";
import { isExtensionAvailable, isNodeTypeSelected } from "@/components/utils";

export const TEXT_ALIGN_VARIANTS = [
  "left",
  "center",
  "right",
  "justify"
] as const;

export type TextAlignVariant = (typeof TEXT_ALIGN_VARIANTS)[number];

export interface UseTextAlignConfig {
  editor?: Editor | null;
  alignVariant: TextAlignVariant;
  hideWhenUnavailable?: boolean;
  onExecute?: () => void;
  onSuccess?: () => void;
  onError?: () => void;
}

const checkCanExecute = ({
  editor,
  alignVariant
}: {
  editor: Editor | null;
  alignVariant: TextAlignVariant;
}): boolean => {
  if (!editor || !editor.isEditable) return false;
  if (
    !isExtensionAvailable(editor, "textAlign") ||
    isNodeTypeSelected(editor, ["image", "horizontalRule"])
  )
    return false;

  return editor.can().setTextAlign(alignVariant);
};

const hasSetTextAlign = (
  commands: ChainedCommands
): commands is ChainedCommands & {
  setTextAlign: (align: TextAlignVariant) => ChainedCommands;
} => {
  return "setTextAlign" in commands;
};

const checkIsActive = ({
  editor,
  alignVariant
}: {
  editor: Editor | null;
  alignVariant: TextAlignVariant;
}): boolean => {
  if (!editor || !editor.isEditable) return false;
  return editor.isActive({ textAlign: alignVariant });
};

const execute = ({
  editor,
  alignVariant
}: {
  editor: Editor | null;
  alignVariant: TextAlignVariant;
}): boolean => {
  if (!editor || !editor.isEditable) return false;
  if (!checkCanExecute({ editor, alignVariant })) return false;

  const chain = editor.chain().focus();
  if (hasSetTextAlign(chain)) {
    return chain.setTextAlign(alignVariant).run();
  }

  return false;
};

export const checkShouldShow = ({
  editor,
  hideWhenUnavailable,
  alignVariant
}: {
  editor: Editor | null;
  hideWhenUnavailable: boolean;
  alignVariant: TextAlignVariant;
}): boolean => {
  if (!editor || !editor.isEditable) return false;
  if (!isExtensionAvailable(editor, "textAlign")) return false;

  if (hideWhenUnavailable && !editor.isActive("code")) {
    return checkCanExecute({ editor, alignVariant });
  }

  return true;
};

export function useTextAlign({
  hideWhenUnavailable = false,
  alignVariant
}: UseTextAlignConfig) {
  const { editor } = useTiptapEditor();
  const [isVisible, setIsVisible] = React.useState<boolean>(true);

  React.useEffect(() => {
    if (!editor) return;

    const handleSelectionUpdate = () => {
      setIsVisible(
        checkShouldShow({ editor, hideWhenUnavailable, alignVariant })
      );
    };

    handleSelectionUpdate();

    editor.on("selectionUpdate", handleSelectionUpdate);

    return () => {
      editor.off("selectionUpdate", handleSelectionUpdate);
    };
  }, [alignVariant, editor, hideWhenUnavailable, setIsVisible]);

  const isActive = checkIsActive({ editor, alignVariant });

  const canToggle = checkCanExecute({ editor, alignVariant });

  const handleToggle = React.useCallback(() => {
    if (!editor) return false;

    return execute({ editor, alignVariant });
  }, [editor, alignVariant]);

  return {
    isVisible,
    isActive,
    handleToggle,
    canToggle
  };
}
