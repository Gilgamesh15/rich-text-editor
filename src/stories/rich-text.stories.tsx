import type { Meta, StoryObj } from "@storybook/nextjs";
import content from "./lib/content.json";
import { RichText } from "@/rich-text/rich-text";

export default {
  title: "Rich Text/Display"
} as Meta;

export const TempStory: StoryObj = {
  render: () => {
    return <RichText content={content} />;
  }
};
