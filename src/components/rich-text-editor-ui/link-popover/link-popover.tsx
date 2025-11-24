"use client";

import React from "react";
import { CornerDownLeftIcon, LinkIcon } from "lucide-react";
import { ExternalLinkIcon } from "lucide-react";
import { TrashIcon } from "lucide-react";
import {
  useLink,
  UseLinkPopoverConfig
} from "@/components/rich-text-editor-ui/link-popover";
import { Popover, PopoverContent } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger
} from "@/components/ui/tooltip";
import {
  ButtonGroup,
  ButtonGroupSeparator
} from "@/components/ui/button-group";
import { Input } from "@/components/ui/input";
import { RichTextEditorPopoverTrigger } from "@/components/rich-text-editor-primitives/rich-text-editor-popover-trigger";

export const LinkPopover = ({
  hideWhenUnavailable = false,
  onOpenChange,
  autoOpenOnLinkActive = true,
  ...props
}: UseLinkPopoverConfig &
  React.ComponentProps<typeof Button> & {
    onOpenChange?: (isOpen: boolean) => void;
    autoOpenOnLinkActive?: boolean;
  }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const {
    isVisible,
    canExecute,
    isActive,
    url,
    setUrl,
    handleExecute,
    handleRemove,
    handleOpen
  } = useLink({
    hideWhenUnavailable
  });

  const handleOnOpenChange = React.useCallback(
    (nextIsOpen: boolean) => {
      setIsOpen(nextIsOpen);
      onOpenChange?.(nextIsOpen);
    },
    [onOpenChange]
  );

  const handleSetLink = React.useCallback(() => {
    handleExecute();
    setIsOpen(false);
  }, [handleExecute]);

  React.useEffect(() => {
    if (autoOpenOnLinkActive && isActive) {
      setIsOpen(true);
    }
  }, [autoOpenOnLinkActive, isActive]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleExecute();
    }
  };

  if (!isVisible) {
    return null;
  }

  return (
    <Popover open={isOpen} onOpenChange={handleOnOpenChange}>
      <RichTextEditorPopoverTrigger
        isActive={isActive}
        disabled={!canExecute}
        tooltip="Link"
        icon={LinkIcon}
        {...props}
      />

      <PopoverContent>
        <ButtonGroup>
          <ButtonGroup>
            <Input
              type="url"
              placeholder="Paste a link..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
            />
            <Tooltip delayDuration={1200}>
              <TooltipTrigger asChild>
                <Button
                  variant="secondary"
                  size="icon"
                  onClick={handleSetLink}
                  disabled={!url && !isActive}
                >
                  <CornerDownLeftIcon />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Apply link</TooltipContent>
            </Tooltip>
          </ButtonGroup>
          <ButtonGroup>
            <Tooltip delayDuration={1200}>
              <TooltipTrigger asChild>
                <Button
                  variant="secondary"
                  size="icon"
                  onClick={() => handleOpen()}
                  disabled={!url && !isActive}
                >
                  <ExternalLinkIcon />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Open in new window</TooltipContent>
            </Tooltip>
            <ButtonGroupSeparator />
            <Tooltip delayDuration={1200}>
              <TooltipTrigger asChild>
                <Button
                  variant="secondary"
                  size="icon"
                  onClick={handleRemove}
                  disabled={!url && !isActive}
                >
                  <TrashIcon />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Remove link</TooltipContent>
            </Tooltip>
          </ButtonGroup>
        </ButtonGroup>
      </PopoverContent>
    </Popover>
  );
};

export default LinkPopover;
