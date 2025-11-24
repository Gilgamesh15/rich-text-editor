"use client";

import React from "react";
import { Kbd } from "../ui/kbd";
import { LucideIcon } from "lucide-react";
import { parseShortcutKeys } from "../utils";
import { DropdownMenuItem } from "../ui/dropdown-menu";
import { cn } from "@/lib/utils";

const RichTextDropdownMenuItem = ({
  isActive = false,
  isVisible = true,
  className,
  icon: Icon,
  text,
  shortcutKeys,
  showShortcut = false,
  ...props
}: React.ComponentProps<typeof DropdownMenuItem> & {
  isActive?: boolean;
  isVisible?: boolean;
  icon?: LucideIcon;
  text?: string;
  shortcutKeys?: string;
  showShortcut?: boolean;
}) => {
  if (!isVisible) {
    return null;
  }

  return (
    <DropdownMenuItem
      className={cn(
        isActive &&
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        className
      )}
      tabIndex={-1}
      {...props}
    >
      {Icon && <Icon />}
      <span>{text}</span>
      {showShortcut && (
        <Kbd className="ml-auto">{parseShortcutKeys({ shortcutKeys })}</Kbd>
      )}
    </DropdownMenuItem>
  );
};

export { RichTextDropdownMenuItem };
