"use client";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import React, { useCallback } from "react";
import {
  useDropzone,
  DropzoneOptions,
  Accept,
  FileRejection,
  DropzoneState
} from "react-dropzone";
import {
  AlertCircleIcon,
  CloudUpload,
  FileArchiveIcon,
  FileAudioIcon,
  FileCodeIcon,
  FileSpreadsheetIcon,
  FileTextIcon,
  FileTypeIcon,
  FileVideoIcon,
  ImageIcon,
  LucideIcon,
  Trash2 as RemoveIcon
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle
} from "@/components/ui/empty";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle
} from "@/components/ui/item";
import Image from "next/image";

// --- Context ---
type FileUploadContextType = Pick<
  DropzoneState,
  | "isDragActive"
  | "isDragAccept"
  | "isDragReject"
  | "isFocused"
  | "getRootProps"
  | "getInputProps"
> & {
  accept: Accept;
  errors: string[];
  disabled: boolean;
};

const FileUploadContext = React.createContext<FileUploadContextType | null>(
  null
);

const useFileUploadContext = () => {
  const context = React.useContext(FileUploadContext);
  if (!context) {
    throw new Error(
      "useFileUploadContext must be used within a FileUploadProvider"
    );
  }
  return context;
};

// --- Root Component ---

type FileUploadProps = React.ComponentProps<"div"> &
  Pick<
    DropzoneOptions,
    | "accept"
    | "minSize"
    | "maxSize"
    | "maxFiles"
    | "validator"
    | "maxFiles"
    | "disabled"
  > & {
    onValidationError?: (rejections: FileRejection[]) => void;
  } & (
    | {
        onUpload: (file: File) => Promise<void>;
        multiple?: false;
      }
    | {
        onUpload: (files: File[]) => Promise<void>;
        multiple: true;
      }
  );

const FileUpload = ({
  accept = {
    "image/*": [".jpg", ".jpeg", ".png", ".gif"]
  },
  minSize = 0,
  maxSize = Infinity,
  maxFiles = 0,
  validator,
  multiple = false,
  onUpload,
  onValidationError,
  className,
  disabled = false,
  ...props
}: FileUploadProps) => {
  const [errors, setErrors] = React.useState<string[]>([]);

  const onDrop = useCallback<NonNullable<DropzoneOptions["onDrop"]>>(
    (acceptedFiles, rejectedFiles) => {
      // reset errors
      setErrors([]);

      // call validation error callback if exists
      if (rejectedFiles.length > 0 && onValidationError) {
        onValidationError(rejectedFiles);
      }

      // handle accepted files
      if (multiple) {
        (onUpload as (files: File[]) => Promise<void>)(acceptedFiles);
      } else {
        const [file] = acceptedFiles;
        if (!file) return;

        (onUpload as (file: File) => Promise<void>)(file);
      }
    },
    [multiple, onValidationError, onUpload]
  );

  const onError = useCallback<NonNullable<DropzoneOptions["onError"]>>(
    (error) => {
      setErrors((prevErrors) => [...prevErrors, error.message]);
    },
    []
  );

  const {
    isDragActive,
    isDragAccept,
    isDragReject,
    isFocused,
    getRootProps,
    getInputProps
  } = useDropzone({
    noDragEventsBubbling: true,
    accept,
    minSize,
    maxSize,
    maxFiles,
    validator,
    onDrop,
    onError,
    disabled
  });

  // Clear errors on state change
  React.useEffect(() => {
    setErrors([]);
  }, [isDragActive, isDragAccept, isDragReject, isFocused, disabled]);

  return (
    <FileUploadContext.Provider
      value={{
        isDragActive,
        isDragAccept,
        isDragReject,
        isFocused,
        getRootProps,
        getInputProps,
        accept,
        errors,
        disabled
      }}
    >
      <div className={cn("flex flex-col gap-2", className)} {...props} />
    </FileUploadContext.Provider>
  );
};

// --- File Input Dropzone ---

const FileUploadDropzone = ({
  className,
  "aria-invalid": ariaInvalid,
  ...props
}: Omit<React.ComponentProps<typeof Input>, "disabled">) => {
  const {
    isDragActive,
    isDragAccept,
    isDragReject,
    isFocused,
    getRootProps,
    getInputProps,
    accept,
    disabled
  } = useFileUploadContext();

  return (
    <Empty
      {...getRootProps()}
      className={cn(
        "border border-dashed transition-all cursor-pointer outline-none hover:bg-accent dark:hover:bg-accent/50",
        isFocused && "border-ring ring-ring/50 ring-[3px]",
        disabled && "pointer-events-none opacity-50 cursor-not-allowed",
        {
          "border-blue-500": isDragActive,
          "border-green-500": isDragAccept,
          "ring-destructive/20 dark:ring-destructive/40 border-destructive text-destructive":
            isDragReject || ariaInvalid
        },
        className
      )}
    >
      <EmptyHeader>
        <EmptyMedia
          variant="icon"
          className={cn((isDragReject || ariaInvalid) && "text-destructive")}
        >
          <CloudUpload />
        </EmptyMedia>
        <EmptyTitle>Drag and drop</EmptyTitle>
      </EmptyHeader>
      <EmptyContent>
        <div
          className={cn(
            buttonVariants({
              variant: "outline",
              size: "sm"
            })
          )}
        >
          Click to upload
        </div>
        <EmptyDescription
          className={cn((isDragReject || ariaInvalid) && "text-destructive")}
        >
          {getFileTypesNames(accept)}
        </EmptyDescription>
      </EmptyContent>

      <Input
        {...getInputProps()}
        disabled={disabled}
        aria-invalid={ariaInvalid}
        {...props}
      />
    </Empty>
  );
};

// --- File Input Preview Container ---

const FileUploadPreviewContainer = ({
  className,
  ...props
}: React.ComponentProps<typeof ItemGroup>) => {
  return <ItemGroup className={cn("gap-2", className)} {...props} />;
};

// --- File Input Preview Item ---

// --- File Input Preview Item ---

const FileUploadPreviewItem = ({
  file,
  status,
  onRemove,
  progress,
  className,
  ...props
}: React.ComponentProps<typeof Item> & {
  file?: File;
  status?: "uploading" | "success" | "error";
  onRemove?: () => void;
  progress?: number;
}) => {
  const previewUrl = file ? getPreviewUrl(file) : null;
  const Icon = file ? MIME_ICON_MAP[file.type] : null;
  const isError = status === "error";

  return (
    <Item
      className={cn(
        "relative z-20 overflow-hidden",
        isError && "border-destructive",
        className
      )}
      variant="outline"
      size="sm"
      {...props}
    >
      <ItemMedia
        variant={!!previewUrl ? "image" : "icon"}
        className={cn("relative", isError && "text-destructive")}
      >
        {isError ? (
          <AlertCircleIcon />
        ) : !!previewUrl ? (
          <Image src={previewUrl} alt={file?.name ?? "File preview"} fill />
        ) : Icon ? (
          <Icon />
        ) : (
          <ImageIcon />
        )}
      </ItemMedia>

      <ItemContent>
        <ItemTitle>{file?.name ?? "Unknown file"}</ItemTitle>
        {file && (
          <ItemDescription>
            <span>{getFormattedFileType(file)}</span>{" "}
            <span>{getReadableFileSize(file)}</span>
            {status === "uploading" && progress !== undefined && (
              <span className="text-xs text-muted-foreground">
                {" • "}
                {Math.round(progress)}%
              </span>
            )}
            {isError && (
              <span className="text-xs text-destructive">
                {" • "}Upload failed
              </span>
            )}
          </ItemDescription>
        )}
      </ItemContent>

      <ItemActions>
        <Button
          size="icon"
          onClick={onRemove}
          variant="destructive"
          disabled={!onRemove}
        >
          <RemoveIcon />
        </Button>
      </ItemActions>

      {status === "uploading" && progress !== undefined && (
        <div
          className="absolute left-0 bottom-0 h-full bg-accent/50 transition-all duration-300 border-r z-10"
          style={{ width: `${progress}%` }}
        />
      )}
    </Item>
  );
};

// --- File Input Errors ---

const FileUploadErrors = ({
  className,
  ...props
}: React.ComponentProps<"div">) => {
  const { errors } = useFileUploadContext();

  if (errors.length === 0) return null;

  return (
    <div
      className={cn("flex flex-col gap-1 text-destructive", className)}
      {...props}
    >
      {errors.map((error, index) => (
        <span key={index} className="text-sm">
          {error}
        </span>
      ))}
    </div>
  );
};

export {
  FileUpload,
  FileUploadDropzone,
  FileUploadPreviewContainer,
  FileUploadPreviewItem,
  FileUploadErrors
};

// --- Utility Functions ---

export function getPreviewUrl(file: File): string | null {
  if (!file) return null;

  const previewableTypes = [
    /^image\//, // png, jpg, gif, webp, svg
    /^video\//, // mp4, webm, etc.
    /^audio\//, // mp3, wav, etc.
    /^text\//, // txt, csv, etc.
    /^application\/pdf$/ // PDF
  ];

  const isPreviewable = previewableTypes.some((type) => type.test(file.type));
  if (!isPreviewable) return null;

  return URL.createObjectURL(file);
}

export const MIME_ICON_MAP: Record<string, LucideIcon> = {
  // Images
  "image/png": ImageIcon,
  "image/jpeg": ImageIcon,
  "image/jpg": ImageIcon,
  "image/gif": ImageIcon,
  "image/webp": ImageIcon,
  "image/svg+xml": ImageIcon,
  "image/bmp": ImageIcon,
  "image/tiff": ImageIcon,
  "image/heic": ImageIcon,

  // PDFs
  "application/pdf": FileTextIcon,

  // Text
  "text/plain": FileTextIcon,
  "text/csv": FileSpreadsheetIcon,
  "text/html": FileCodeIcon,
  "text/css": FileCodeIcon,
  "text/javascript": FileCodeIcon,
  "application/json": FileCodeIcon,
  "application/xml": FileCodeIcon,

  // Audio
  "audio/mpeg": FileAudioIcon,
  "audio/mp3": FileAudioIcon,
  "audio/wav": FileAudioIcon,
  "audio/ogg": FileAudioIcon,
  "audio/webm": FileAudioIcon,
  "audio/flac": FileAudioIcon,

  // Video
  "video/mp4": FileVideoIcon,
  "video/webm": FileVideoIcon,
  "video/ogg": FileVideoIcon,
  "video/x-matroska": FileVideoIcon, // mkv

  // Archives
  "application/zip": FileArchiveIcon,
  "application/x-7z-compressed": FileArchiveIcon,
  "application/x-rar-compressed": FileArchiveIcon,
  "application/x-tar": FileArchiveIcon,
  "application/gzip": FileArchiveIcon,

  // Office + documents
  "application/msword": FileTextIcon, // .doc
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
    FileTextIcon, // .docx

  "application/vnd.ms-excel": FileSpreadsheetIcon, // .xls
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":
    FileSpreadsheetIcon, // .xlsx
  "application/vnd.ms-powerpoint": FileTypeIcon, // .ppt
  "application/vnd.openxmlformats-officedocument.presentationml.presentation":
    FileTypeIcon, // .pptx
  "application/javascript": FileCodeIcon,
  "application/x-typescript": FileCodeIcon,
  "application/x-python": FileCodeIcon,
  "application/x-sh": FileCodeIcon,
  "application/x-c++src": FileCodeIcon,
  "application/x-csrc": FileCodeIcon,
  "application/x-rustsrc": FileCodeIcon
};

export const getFormattedFileType = (file: File): string => {
  const mime = file.type;

  const TYPE_MAP: Record<string, string> = {
    // Images
    "image/png": "PNG Image",
    "image/jpeg": "JPEG Image",
    "image/jpg": "JPG Image",
    "image/gif": "GIF Image",
    "image/webp": "WebP Image",
    "image/svg+xml": "SVG Image",
    "image/bmp": "Bitmap Image",
    "image/tiff": "TIFF Image",
    "image/heic": "HEIC Image",

    // PDFs
    "application/pdf": "PDF Document",

    // Text
    "text/plain": "Text File",
    "text/csv": "CSV File",
    "text/html": "HTML Document",
    "text/css": "CSS File",
    "text/javascript": "JavaScript File",
    "application/json": "JSON File",
    "application/xml": "XML File",

    // Audio
    "audio/mpeg": "MP3 Audio",
    "audio/mp3": "MP3 Audio",
    "audio/wav": "WAV Audio",
    "audio/ogg": "OGG Audio",
    "audio/webm": "WebM Audio",
    "audio/flac": "FLAC Audio",

    // Video
    "video/mp4": "MP4 Video",
    "video/webm": "WebM Video",
    "video/ogg": "OGG Video",
    "video/x-matroska": "MKV Video",

    // Archives
    "application/zip": "ZIP Archive",
    "application/x-7z-compressed": "7z Archive",
    "application/x-rar-compressed": "RAR Archive",
    "application/x-tar": "TAR Archive",
    "application/gzip": "GZIP Archive",

    // Office formats
    "application/msword": "Word Document",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
      "Word Document",

    "application/vnd.ms-excel": "Excel Spreadsheet",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":
      "Excel Spreadsheet",

    "application/vnd.ms-powerpoint": "PowerPoint Presentation",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation":
      "PowerPoint Presentation"
  };

  if (mime in TYPE_MAP) return TYPE_MAP[mime];

  // Fallback using extension when MIME is missing or generic
  const ext = file.name.split(".").pop()?.toLowerCase();
  if (ext) return ext.toUpperCase() + " File";

  return "Unknown File";
};

export const getReadableFileSize = (file: File): string => {
  const bytes = file.size;
  if (bytes === 0) return "0 Bytes";

  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  const size = bytes / Math.pow(1024, i);

  // Keep two decimal places for readability
  return `${size.toFixed(2)} ${sizes[i]}`;
};

const getFileTypesNames = (accept: Accept): string => {
  const types: string[] = [];

  for (const key in accept) {
    const extensions = accept[key as keyof Accept];
    if (extensions && extensions.length > 0) {
      extensions.forEach((ext) => {
        types.push(ext.replace(/^\./, "").toUpperCase());
      });
    } else {
      const mainType = key.split("/")[0];
      types.push(mainType.charAt(0).toUpperCase() + mainType.slice(1));
    }
  }

  return types.join(", ");
};
