"use client";

import React from "react";
import { type Editor } from "@tiptap/react";
import { useTiptapEditor } from "@/hooks/use-tiptap-editor";
import { isExtensionAvailable } from "@/components/utils";

export interface UseImageUploadConfig {
  editor: Editor | null;
  hideWhenUnavailable?: boolean;
  onExecute?: () => void;
  onSuccess?: () => void;
  onError?: () => void;
}

const checkIsActive = ({ editor }: { editor: Editor | null }): boolean => {
  if (!editor || !editor.isEditable) return false;
  return editor.isActive("imageUpload");
};

const checkShouldShow = ({
  editor,
  hideWhenUnavailable
}: {
  editor: Editor | null;
  hideWhenUnavailable: boolean;
}): boolean => {
  if (!editor || !editor.isEditable) return false;
  if (!isExtensionAvailable(editor, "imageUpload")) return false;

  if (hideWhenUnavailable && !editor.isActive("code")) {
    return checkCanExecute({ editor });
  }

  return true;
};

const checkCanExecute = ({ editor }: { editor: Editor | null }): boolean => {
  if (!editor || !editor.isEditable) return false;
  if (!isExtensionAvailable(editor, "imageUpload")) return false;

  return editor.can().insertContent({ type: "imageUpload" });
};

const performExecute = ({ editor }: { editor: Editor | null }): boolean => {
  if (!editor || !editor.isEditable) return false;
  if (!checkCanExecute({ editor })) return false;

  try {
    return editor
      .chain()
      .focus()
      .insertContent({
        type: "imageUpload"
      })
      .run();
  } catch {
    return false;
  }
};

export const useImageUpload = ({
  editor: providedEditor,
  hideWhenUnavailable = false,
  onExecute,
  onSuccess,
  onError
}: UseImageUploadConfig) => {
  const { editor } = useTiptapEditor(providedEditor);
  const [isVisible, setIsVisible] = React.useState<boolean>(true);

  React.useEffect(() => {
    if (!editor) return;

    const handleSelectionUpdate = () => {
      setIsVisible(checkShouldShow({ editor, hideWhenUnavailable }));
    };

    handleSelectionUpdate();

    editor.on("selectionUpdate", handleSelectionUpdate);

    return () => {
      editor.off("selectionUpdate", handleSelectionUpdate);
    };
  }, [editor, hideWhenUnavailable, setIsVisible]);

  const isActive = checkIsActive({ editor });

  const canToggle = checkCanExecute({ editor });

  const handleToggle = React.useCallback(() => {
    onExecute?.();

    const success = performExecute({ editor });

    if (success) {
      onSuccess?.();
    } else {
      onError?.();
    }
  }, [editor, onError, onExecute, onSuccess]);

  return {
    isVisible,
    isActive,
    handleToggle,
    canToggle
  };
};
