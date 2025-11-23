"use client";

import React from "react";
import type { Editor } from "@tiptap/react";
import { useTiptapEditor } from "@/hooks/use-tiptap-editor";
import {
  isMarkInSchema,
  isNodeTypeSelected,
  sanitizeUrl
} from "@/components/utils";

export interface UseLinkPopoverConfig {
  editor?: Editor | null;
  hideWhenUnavailable?: boolean;
  onExecute?: () => void;
  onSuccess?: () => void;
  onError?: () => void;
}

const checkIsActive = ({ editor }: { editor: Editor | null }): boolean => {
  if (!editor || !editor.isEditable) return false;
  return editor.isActive("link");
};

const checkShouldShow = ({
  editor,
  hideWhenUnavailable
}: {
  editor: Editor | null;
  hideWhenUnavailable: boolean;
}): boolean => {
  const linkInSchema = isMarkInSchema("link", editor);

  if (!linkInSchema || !editor) {
    return false;
  }

  if (hideWhenUnavailable && !editor.isActive("code")) {
    return checkCanExecute({ editor });
  }

  return true;
};

const checkCanExecute = ({ editor }: { editor: Editor | null }): boolean => {
  if (!editor || !editor.isEditable) return false;

  // The third argument 'true' checks whether the current selection is inside an image caption, and prevents setting a link there
  // If the selection is inside an image caption, we can't set a link
  if (isNodeTypeSelected(editor, ["image"], true)) return false;
  return editor.can().setMark("link");
};

export function useLink({ hideWhenUnavailable = false }: UseLinkPopoverConfig) {
  const { editor } = useTiptapEditor();
  const [url, setUrl] = React.useState<string>("");

  React.useEffect(() => {
    if (!editor) return;

    // Get URL immediately on mount
    const { href } = editor.getAttributes("link");

    if (checkIsActive({ editor }) && url === null) {
      setUrl(href || "");
    }
  }, [editor, url]);

  React.useEffect(() => {
    if (!editor) return;

    const updateLinkState = () => {
      const { href } = editor.getAttributes("link");
      setUrl(href || "");
    };

    editor.on("selectionUpdate", updateLinkState);
    return () => {
      editor.off("selectionUpdate", updateLinkState);
    };
  }, [editor]);

  const handleExecute = React.useCallback(() => {
    if (!url || !editor) return;

    const { selection } = editor.state;
    const isEmpty = selection.empty;

    let chain = editor.chain().focus();

    chain = chain.extendMarkRange("link").setLink({ href: url });

    if (isEmpty) {
      chain = chain.insertContent({ type: "text", text: url });
    }

    chain.run();

    setUrl("");
  }, [editor, url]);

  const handleRemove = React.useCallback(() => {
    if (!editor) return;
    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .unsetLink()
      .setMeta("preventAutolink", true)
      .run();
    setUrl("");
  }, [editor]);

  const handleOpen = React.useCallback(
    (target: string = "_blank", features: string = "noopener,noreferrer") => {
      if (!url) return;

      const safeUrl = sanitizeUrl(url, window.location.href);
      if (safeUrl !== "#") {
        window.open(safeUrl, target, features);
      }
    },
    [url]
  );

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

  const canExecute = checkCanExecute({ editor });

  return {
    isVisible,
    isActive,
    canExecute,
    url,
    setUrl,
    handleExecute,
    handleRemove,
    handleOpen
  };
}
