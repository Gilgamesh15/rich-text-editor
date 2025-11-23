import { RichTextEditor } from "@/components/rich-text-editor";
import { type Meta, type StoryObj } from "@storybook/nextjs";

export default {
  component: RichTextEditor,
  title: "Components/RichTextEditor",
  decorators: [(Story) => <Story />],
  parameters: {
    layout: "centered"
  }
} satisfies Meta<typeof RichTextEditor>;

type Story = StoryObj<typeof RichTextEditor>;

export const Default: Story = {
  args: {}
};
