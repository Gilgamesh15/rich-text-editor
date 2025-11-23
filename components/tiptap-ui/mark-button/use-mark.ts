"use client";

import React from "react";
import type { Editor } from "@tiptap/react";
import { useTiptapEditor } from "@/hooks/use-tiptap-editor";
import { isMarkInSchema, isNodeTypeSelected } from "@/components/utils";

export const MARK_VARIANTS = [
  "bold",
  "italic",
  "strike",
  "code",
  "underline",
  "superscript",
  "subscript"
] as const;

export type MarkVariant = (typeof MARK_VARIANTS)[number];

export interface UseMarkConfig {
  editor: Editor | null;
  markVariant: MarkVariant;
  hideWhenUnavailable?: boolean;
  onExecute?: () => void;
  onSuccess?: () => void;
  onError?: () => void;
}

const checkCanExecute = ({
  editor,
  markVariant
}: {
  editor: Editor | null;
  markVariant: MarkVariant;
}): boolean => {
  if (!editor || !editor.isEditable) return false;
  if (
    !isMarkInSchema(markVariant, editor) ||
    isNodeTypeSelected(editor, ["image"])
  )
    return false;

  return editor.can().toggleMark(markVariant);
};

const checkIsActive = ({
  editor,
  markVariant
}: {
  editor: Editor | null;
  markVariant: MarkVariant;
}): boolean => {
  if (!editor || !editor.isEditable) return false;
  return editor.isActive(markVariant);
};

export function performExecute({
  editor,
  markVariant
}: {
  editor: Editor | null;
  markVariant: MarkVariant;
}): boolean {
  if (!editor || !editor.isEditable) return false;
  if (!checkCanExecute({ editor, markVariant })) return false;

  return editor.chain().focus().toggleMark(markVariant).run();
}

const checkShouldShow = ({
  editor,
  markVariant,
  hideWhenUnavailable
}: {
  editor: Editor | null;
  markVariant: MarkVariant;
  hideWhenUnavailable: boolean;
}): boolean => {
  if (!editor || !editor.isEditable) return false;
  if (!isMarkInSchema(markVariant, editor)) return false;

  if (hideWhenUnavailable && !editor.isActive("code")) {
    return checkCanExecute({ editor, markVariant });
  }

  return true;
};

export function useMark({
  editor: providedEditor,
  onExecute,
  onSuccess,
  onError,
  hideWhenUnavailable = false,
  markVariant
}: UseMarkConfig) {
  const { editor } = useTiptapEditor(providedEditor);

  const [isVisible, setIsVisible] = React.useState<boolean>(true);

  React.useEffect(() => {
    if (!editor) return;

    const handleSelectionUpdate = () => {
      setIsVisible(
        checkShouldShow({ editor, markVariant, hideWhenUnavailable })
      );
    };

    handleSelectionUpdate();

    editor.on("selectionUpdate", handleSelectionUpdate);

    return () => {
      editor.off("selectionUpdate", handleSelectionUpdate);
    };
  }, [editor, hideWhenUnavailable, markVariant, setIsVisible]);

  const isActive = checkIsActive({ editor, markVariant });

  const canToggle = checkCanExecute({ editor, markVariant });

  const handleToggle = React.useCallback(() => {
    onExecute?.();
    const success = performExecute({ editor, markVariant });
    if (success) {
      onSuccess?.();
    } else {
      onError?.();
    }
  }, [editor, markVariant, onExecute, onSuccess, onError]);

  return {
    isVisible,
    isActive,
    handleToggle,
    canToggle
  };
}
