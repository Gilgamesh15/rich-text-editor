"use client";

import React from "react";
import { type Editor } from "@tiptap/react";
import { useTiptapEditor } from "@/hooks/use-tiptap-editor";
import { isNodeTypeSelected } from "@/components/utils";

export type UndoRedoAction = "undo" | "redo";

export interface UseUndoRedoConfig {
  editor: Editor | null;
  action: UndoRedoAction;
  hideWhenUnavailable?: boolean;
  onExecute?: () => void;
  onSuccess?: () => void;
  onError?: () => void;
}

const checkCanExecute = ({
  editor,
  action
}: {
  editor: Editor | null;
  action: UndoRedoAction;
}): boolean => {
  if (!editor || !editor.isEditable) return false;
  if (isNodeTypeSelected(editor, ["image"])) return false;

  return action === "undo" ? editor.can().undo() : editor.can().redo();
};

const checkShouldShow = ({
  editor,
  hideWhenUnavailable,
  action
}: {
  editor: Editor | null;
  hideWhenUnavailable: boolean;
  action: UndoRedoAction;
}): boolean => {
  if (!editor || !editor.isEditable) return false;

  if (hideWhenUnavailable && !editor.isActive("code")) {
    return checkCanExecute({ editor, action });
  }

  return true;
};

const execute = ({
  editor,
  action
}: {
  editor: Editor | null;
  action: UndoRedoAction;
}): boolean => {
  if (!editor || !editor.isEditable) return false;
  if (!checkCanExecute({ editor, action })) return false;

  const chain = editor.chain().focus();
  return action === "undo" ? chain.undo().run() : chain.redo().run();
};

export const useUndoRedo = ({
  action,
  hideWhenUnavailable = false
}: UseUndoRedoConfig) => {
  const { editor } = useTiptapEditor();
  const [isVisible, setIsVisible] = React.useState<boolean>(true);

  React.useEffect(() => {
    if (!editor) return;

    const handleSelectionUpdate = () => {
      setIsVisible(checkShouldShow({ editor, hideWhenUnavailable, action }));
    };

    handleSelectionUpdate();

    editor.on("selectionUpdate", handleSelectionUpdate);

    return () => {
      editor.off("selectionUpdate", handleSelectionUpdate);
    };
  }, [action, editor, hideWhenUnavailable, setIsVisible]);

  const isActive = editor?.isActive("blockquote") || false;

  const canExecute = checkCanExecute({ editor, action });

  const handleExecute = React.useCallback(() => {
    if (!editor) return false;

    return execute({ editor, action });
  }, [editor, action]);

  return {
    isVisible,
    isActive,
    handleExecute,
    canExecute
  };
};
