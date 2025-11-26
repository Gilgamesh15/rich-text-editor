import type { Meta, StoryObj } from "@storybook/nextjs";
import React from "react";
import {
  FileUpload,
  FileUploadDropzone,
  FileUploadErrors,
  FileUploadPreviewContainer,
  FileUploadPreviewItem
} from "../components/file-upload";

export default {
  title: "Components/FileUpload",
  component: FileUpload
} satisfies Meta<typeof FileUpload>;

type Story = StoryObj<typeof FileUpload>;

export const Default: Story = {
  render: function Render() {
    const [files, setFiles] = React.useState<File[]>([]);

    return (
      <FileUpload onUpload={(files) => setFiles(files)} multiple>
        <FileUploadDropzone />
        <FileUploadPreviewContainer>
          {files.map((file, index) => (
            <FileUploadPreviewItem
              key={index}
              file={file}
              onRemove={() =>
                setFiles((prev) => prev.filter((_, i) => i !== index))
              }
            />
          ))}
        </FileUploadPreviewContainer>
        <FileUploadErrors />
      </FileUpload>
    );
  }
};
