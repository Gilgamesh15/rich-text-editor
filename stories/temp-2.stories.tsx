import type { Meta, StoryObj } from "@storybook/nextjs";
import {
  FileUpload,
  FileUploadDropzone,
  FileUploadErrors,
  FileUploadPreviewContainer,
  FileUploadPreviewItem
} from "@/stories/temp-2";
import React, { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export default {
  title: "Components/FileUploader 2",
  component: FileUpload
} satisfies Meta<typeof FileUpload>;

type Story = StoryObj<typeof FileUpload>;

export interface FileItem {
  id: string;
  file: File;
  progress: number;
  status: "uploading" | "success" | "error";
  url?: string;
  abortController?: AbortController;
}

function useFileUpload(options: {
  upload?: (
    file: File,
    onProgress: (event: { progress: number }) => void,
    signal: AbortSignal
  ) => Promise<string>;
  onSuccess?: (url: string) => void;
  onError?: (error: Error) => void;
}) {
  const [fileItems, setFileItems] = useState<FileItem[]>([]);

  const uploadFile = async (file: File): Promise<string | null> => {
    const abortController = new AbortController();
    const fileId = crypto.randomUUID();

    const newFileItem: FileItem = {
      id: fileId,
      file,
      progress: 0,
      status: "uploading",
      abortController
    };

    setFileItems((prev) => [...prev, newFileItem]);

    try {
      if (!options.upload) {
        throw new Error("Upload function is not defined");
      }

      const url = await options.upload(
        file,
        (event: { progress: number }) => {
          setFileItems((prev) =>
            prev.map((item) =>
              item.id === fileId ? { ...item, progress: event.progress } : item
            )
          );
        },
        abortController.signal
      );

      if (!url) throw new Error("Upload failed: No URL returned");

      if (!abortController.signal.aborted) {
        setFileItems((prev) =>
          prev.map((item) =>
            item.id === fileId
              ? { ...item, status: "success", url, progress: 100 }
              : item
          )
        );
        options.onSuccess?.(url);
        return url;
      }

      return null;
    } catch (error) {
      if (!abortController.signal.aborted) {
        setFileItems((prev) =>
          prev.map((item) =>
            item.id === fileId
              ? { ...item, status: "error", progress: 0 }
              : item
          )
        );
        options.onError?.(
          error instanceof Error ? error : new Error("Upload failed")
        );
      }
      return null;
    }
  };

  const uploadFiles = async (files: File[]): Promise<string[]> => {
    if (!files || files.length === 0) {
      options.onError?.(new Error("No files to upload"));
      return [];
    }

    // Upload all files concurrently
    const uploadPromises = files.map((file) => uploadFile(file));
    const results = await Promise.all(uploadPromises);

    // Filter out null results (failed uploads)
    return results.filter((url): url is string => url !== null);
  };

  const removeFileItem = (fileId: string) => {
    setFileItems((prev) => {
      const fileToRemove = prev.find((item) => item.id === fileId);
      if (fileToRemove?.abortController) {
        fileToRemove.abortController.abort();
      }
      if (fileToRemove?.url) {
        URL.revokeObjectURL(fileToRemove.url);
      }
      return prev.filter((item) => item.id !== fileId);
    });
  };

  const clearAllFiles = () => {
    fileItems.forEach((item) => {
      if (item.abortController) {
        item.abortController.abort();
      }
      if (item.url) {
        URL.revokeObjectURL(item.url);
      }
    });
    setFileItems([]);
  };

  return {
    fileItems,
    uploadFiles,
    removeFileItem,
    clearAllFiles
  };
}

export const LoadingItem: Story = {
  render: function Render() {
    const [progress, setProgress] = React.useState(0);

    React.useEffect(() => {
      const interval = setInterval(() => {
        setProgress((prev) => {
          const next = prev + Math.random() * 10;
          return next >= 100 ? 100 : next;
        });
      }, 500);
      return () => clearInterval(interval);
    }, []);

    return (
      <FileUploadPreviewItem
        file={new File([], "loading-file.png", { type: "image/png" })}
        progress={progress}
        status="uploading"
      />
    );
  }
};

export const ErrorItem: Story = {
  render: function Render() {
    return (
      <FileUploadPreviewItem
        file={new File([], "failed-upload.png", { type: "image/png" })}
        status="error"
        onRemove={() => console.log("Remove error item")}
      />
    );
  }
};

export const DoneItem: Story = {
  render: function Render() {
    return (
      <FileUploadPreviewItem
        file={new File([], "completed-file.png", { type: "image/png" })}
        status="success"
        onRemove={() => console.log("Remove completed item")}
      />
    );
  }
};

export const Default: Story = {
  render: function Render() {
    const { fileItems, uploadFiles, removeFileItem, clearAllFiles } =
      useFileUpload({
        upload: async (file, onProgress, signal) => {
          // Simulate upload with progress
          return new Promise((resolve, reject) => {
            let progress = 0;
            const interval = setInterval(() => {
              if (signal.aborted) {
                clearInterval(interval);
                reject(new Error("Upload cancelled"));
                return;
              }

              progress += Math.random() * 15;
              if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                resolve(`https://example.com/${file.name}`);
              }
              onProgress({ progress });
            }, 300);
          });
        }
      });

    const onUpload = async (uploadedFiles: File[]) => {
      toast.promise(uploadFiles(uploadedFiles), {
        loading: "Uploading files...",
        success: "Files uploaded successfully!",
        error: "Failed to upload files."
      });
    };

    return (
      <div className="space-y-4">
        <FileUpload multiple onUpload={onUpload}>
          <FileUploadDropzone />
          <FileUploadPreviewContainer>
            {fileItems.map((fileItem) => (
              <FileUploadPreviewItem
                key={fileItem.id}
                file={fileItem.file}
                status={fileItem.status}
                progress={fileItem.progress}
                onRemove={() => removeFileItem(fileItem.id)}
              />
            ))}
          </FileUploadPreviewContainer>
          <FileUploadErrors />
        </FileUpload>

        {fileItems.length > 0 && (
          <Button onClick={clearAllFiles} variant="outline">
            Clear All
          </Button>
        )}
      </div>
    );
  }
};
