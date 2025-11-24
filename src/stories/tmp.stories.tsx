import type { Meta, StoryObj } from "@storybook/nextjs";
import content from "./lib/content.json";
import { RichText } from "@/components/rich-text";

export default {
  title: "Temporary/Temp Stories"
} as Meta;

export const TempStory: StoryObj = {
  render: () => {
    return <RichText content={content} />;
  }
};
