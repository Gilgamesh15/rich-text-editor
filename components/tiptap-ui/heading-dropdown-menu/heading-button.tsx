"use client";

import React from "react";
import { HeadingIcon, LucideIcon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
  Heading1Icon,
  Heading2Icon,
  Heading3Icon,
  Heading4Icon,
  Heading5Icon,
  Heading6Icon
} from "lucide-react";
import { RichTextDropdownMenuItem } from "@/components/rich-text-editor-primitives/rich-text-editor-dropdown-menu-item";
import { RichTextEditorDropdownMenuTrigger } from "@/components/rich-text-editor-primitives/rich-text-editor-dropdown-menu-trigger copy";
import {
  Level,
  LEVELS,
  useHeading,
  UseHeadingConfig,
  useHeadingDropdownMenu
} from "./use-heading";
import { useTiptapEditor } from "@/hooks/use-tiptap-editor";

const SHORTCUT_KEY = undefined;
const ICON = HeadingIcon;
const TOOLTIP = "Heading";
const TEXT = undefined;

export const OPTIONS_ICONS: Record<Level, LucideIcon> = {
  1: Heading1Icon,
  2: Heading2Icon,
  3: Heading3Icon,
  4: Heading4Icon,
  5: Heading5Icon,
  6: Heading6Icon
};

export const OPTIONS_SHORTCUT_KEYS: Record<Level, string> = {
  1: "ctrl+alt+1",
  2: "ctrl+alt+2",
  3: "ctrl+alt+3",
  4: "ctrl+alt+4",
  5: "ctrl+alt+5",
  6: "ctrl+alt+6"
};

const getOptionText = (level: Level): string => `Heading ${level}`;

const HeadingDropdownMenu = ({
  editor: providedEditor,
  hideWhenUnavailable = false,
  showShortcut = false,
  showChevron = true,
  onExecute,
  onSuccess,
  onError,
  ...props
}: UseHeadingConfig &
  React.ComponentProps<typeof Button> & {
    showShortcut?: boolean;
    showChevron?: boolean;
  }) => {
  const { editor } = useTiptapEditor(providedEditor);
  const { isVisible, isActive, activeOption, canToggle } =
    useHeadingDropdownMenu({
      editor,
      hideWhenUnavailable
    });

  if (!isVisible) {
    return null;
  }

  return (
    <DropdownMenu>
      <RichTextEditorDropdownMenuTrigger
        isActive={isActive}
        disabled={!canToggle}
        tooltip={TOOLTIP}
        text={TEXT}
        shortcutKeys={SHORTCUT_KEY}
        showShortcut={showShortcut}
        showChevron={showChevron}
        icon={OPTIONS_ICONS[activeOption as Level] || ICON}
        {...props}
      />

      <DropdownMenuContent align="start">
        {LEVELS.map((level) => (
          <HeadingDropdownMenuItem
            key={level}
            editor={editor}
            level={level}
            onExecute={onExecute}
            onSuccess={onSuccess}
            onError={onError}
          />
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

const HeadingDropdownMenuItem = ({
  editor: providedEditor,
  level,
  hideWhenUnavailable = false,
  showShortcut = false,
  onExecute,
  onSuccess,
  onError,
  ...props
}: UseHeadingConfig &
  React.ComponentProps<typeof DropdownMenuItem> & {
    level: Level;
    showShortcut?: boolean;
  }) => {
  const { editor } = useTiptapEditor(providedEditor);
  const { isVisible, isActive, handleToggle, canToggle } = useHeading({
    editor,
    level,
    hideWhenUnavailable,
    onExecute,
    onSuccess,
    onError
  });

  if (!isVisible) {
    return null;
  }

  return (
    <RichTextDropdownMenuItem
      key={level}
      isVisible={isVisible}
      isActive={isActive}
      icon={OPTIONS_ICONS[level]}
      text={getOptionText(level)}
      disabled={!canToggle}
      shortcutKeys={OPTIONS_SHORTCUT_KEYS[level]}
      showShortcut={showShortcut}
      onClick={handleToggle}
      {...props}
    />
  );
};

export { HeadingDropdownMenu as HeadingButton };
