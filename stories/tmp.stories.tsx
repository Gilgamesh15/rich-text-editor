import type { Meta, StoryObj } from "@storybook/nextjs";
import { renderToReactElement } from "@tiptap/static-renderer/pm/react";
import content from "@/components/tiptap-templates/simple/data/content.json";
import { RICH_TEXT_EDITOR_EXTENSIONS } from "@/components/extensions";

export default {
  title: "Temporary/Temp Stories"
} as Meta;

export const TempStory: StoryObj = {
  render: () => {
    return (
      <div className="rich-text">
        {renderToReactElement({
          content: content,
          extensions: RICH_TEXT_EDITOR_EXTENSIONS
        })}
      </div>
    );
  }
};
