import type { Meta, StoryObj } from "@storybook/nextjs";
import {
  FileInput,
  FileInputDropzone,
  FileInputErrors,
  FileInputPreviewContainer,
  FileInputPreviewItem
} from "@/stories/temp";
import React from "react";

export default {
  title: "Components/FileUploader",
  component: FileInput
} satisfies Meta<typeof FileInput>;

type Story = StoryObj<typeof FileInput>;

export const Default: Story = {
  render: function Render() {
    const [files, setFiles] = React.useState<File[]>([]);

    return (
      <FileInput value={files} onValueChange={setFiles} multiple>
        <FileInputDropzone />
        <FileInputPreviewContainer>
          {files.map((file, index) => (
            <FileInputPreviewItem key={index} file={file} index={index} />
          ))}
        </FileInputPreviewContainer>
        <FileInputErrors />
      </FileInput>
    );
  }
};
