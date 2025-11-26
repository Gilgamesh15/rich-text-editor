"use client";

import React from "react";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { parseShortcutKeys } from "@/rich-text/utils";
import { Kbd } from "@/components/ui/kbd";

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
