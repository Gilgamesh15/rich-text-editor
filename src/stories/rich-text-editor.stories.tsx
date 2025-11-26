import { RichTextEditor } from "@/rich-text/rich-text-editor";
import { type Meta, type StoryObj } from "@storybook/nextjs";
import content from "./lib/content.json";

export default {
  component: RichTextEditor,
  title: "Rich Text/Editor",
  parameters: {}
} satisfies Meta<typeof RichTextEditor>;

type Story = StoryObj<typeof RichTextEditor>;

export const Default: Story = {
  args: {
    className: "h-[100vh]",
    defaultValue: content
  }
};
