import { renderToReactElement } from "@tiptap/static-renderer/pm/react";
import { RICH_TEXT_EDITOR_EXTENSIONS } from "./extensions";
import { JSONContent, Node } from "@tiptap/react";
import { cn } from "@/lib/utils";

const RichText = ({
  content,
  className
}: {
  content: JSONContent | Node;
  className?: string;
}) => {
  return (
    <div className={cn(className, "rich-text")}>
      {renderToReactElement({
        content: content,
        extensions: RICH_TEXT_EDITOR_EXTENSIONS
      })}
    </div>
  );
};

export { RichText };
