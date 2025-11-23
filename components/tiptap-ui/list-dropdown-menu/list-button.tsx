"use client";

import React from "react";
import { ListIcon, ListOrderedIcon, ListTodoIcon, LucideIcon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { RichTextDropdownMenuItem } from "@/components/rich-text-editor-primitives/rich-text-editor-dropdown-menu-item";
import { LIST_VARIANTS, ListVariant, useList, UseListConfig, useListDropdownMenu } from "./use-list";
import { RichTextEditorDropdownMenuTrigger } from "@/components/rich-text-editor-primitives/rich-text-editor-dropdown-menu-trigger copy";
import { useTiptapEditor } from "@/hooks/use-tiptap-editor";

const SHORTCUT_KEY = undefined
const ICON = ListIcon
const TOOLTIP = "List";
const TEXT = undefined

export const OPTIONS_ICONS: Record<ListVariant, LucideIcon> = {
  bulletList: ListIcon,
  orderedList: ListOrderedIcon,
  taskList: ListTodoIcon
};

export const OPTIONS_LABELS: Record<ListVariant, string> = {
  bulletList: "Bullet List",
  orderedList: "Ordered List",
  taskList: "Task List"
};

export const OPTIONS_SHORTCUT_KEYS: Record<ListVariant, string> = {
  bulletList: "mod+shift+8",
  orderedList: "mod+shift+7",
  taskList: "mod+shift+9"
};


export const ListDropdownMenu = ({ editor: providedEditor,
  hideWhenUnavailable = false,
  showShortcut = false,
  showChevron = true,
  ...props
}: UseListConfig &
  React.ComponentProps<typeof Button> & {
    showShortcut?: boolean;
    showChevron?: boolean;
  }) => {
  const { editor } = useTiptapEditor(providedEditor);
  const {
    isVisible,
    isActive,
    activeOption,
    canToggle
  } = useListDropdownMenu({
    editor,
    hideWhenUnavailable,
  });


  if (!isVisible) {
    return null;
  }

  return (
    <DropdownMenu >
      <RichTextEditorDropdownMenuTrigger
        isActive={isActive}
        disabled={!canToggle}
        tooltip={TOOLTIP}
        text={TEXT}
        icon={OPTIONS_ICONS[activeOption as ListVariant] || ICON}
        shortcutKeys={SHORTCUT_KEY}
        showShortcut={showShortcut}
        showChevron={showChevron}
        {...props}
      />


      <DropdownMenuContent align="start">
        {LIST_VARIANTS.map((variant) => (
          <ListDropdownMenuItem
            key={variant}
            listVariant={variant}
            editor={editor}
            hideWhenUnavailable={hideWhenUnavailable}
            showShortcut={showShortcut}
          />
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

const ListDropdownMenuItem = ({
  listVariant,
  editor: providedEditor,
  hideWhenUnavailable = false,
  showShortcut = false,
  ...props
}: UseListConfig &
  React.ComponentProps<typeof DropdownMenuItem> & {
    listVariant: ListVariant;
    showShortcut?: boolean;
  }) => {
  const { editor } = useTiptapEditor(providedEditor);
  const {
    isVisible,
    canToggle,
    isActive,
    handleToggle,
  } = useList({
    editor,
    hideWhenUnavailable,
    listVariant
  });

  if (!isVisible) {
    return null;
  }

  return (<RichTextDropdownMenuItem
    isVisible={isVisible}
    isActive={isActive}
    icon={OPTIONS_ICONS[listVariant]}
    text={OPTIONS_LABELS[listVariant]}
    disabled={!canToggle}
    shortcutKeys={OPTIONS_SHORTCUT_KEYS[listVariant]}
    showShortcut={showShortcut}
    onClick={handleToggle}
    {...props}
  />
  );
};

export { ListDropdownMenu as ListButton };
