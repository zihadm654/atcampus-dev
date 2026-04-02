import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { useUploadThing } from "@/lib/uploadthing";

export interface Attachment {
  error?: string;
  file: File;
  id: string;
  isUploading: boolean;
  mediaId?: string;
  preview?: string;
  progress?: number;
}

const MAX_FILE_SIZE = {
  pdf: 10 * 1024 * 1024, // 10MB
};

const ALLOWED_PDF_TYPES = ["application/pdf"];

export default function useMediaUpload() {
  const [attachments, setAttachments] = useState<Attachment[]>([]);

  // Clean up object URLs when attachments are removed
  useEffect(
    () => () => {
      attachments.forEach((attachment) => {
        if (attachment.preview) {
          URL.revokeObjectURL(attachment.preview);
        }
      });
    },
    [attachments]
  );

  const validateFile = useCallback((file: File) => {
    if (file.type.startsWith("application/")) {
      if (!ALLOWED_PDF_TYPES.includes(file.type)) {
        return "Invalid pdf type. Only pdf are allowed.";
      }
      if (file.size > MAX_FILE_SIZE.pdf) {
        return "pdf size exceeds 10MB limit.";
      }
    } else {
      return "Invalid file type. Only pdf are allowed.";
    }
    return null;
  }, []);

  const { startUpload, isUploading, routeConfig } = useUploadThing(
    "pdfAttachment",
    {
      onBeforeUploadBegin(files) {
        const validFiles: File[] = [];
        const errors: { [key: string]: string } = {};

        files.forEach((file) => {
          const error = validateFile(file);
          if (error) {
            errors[file.name] = error;
          } else {
            const extension = file.name.split(".").pop();
            const newFile = new File(
              [file],
              `attachment_${crypto.randomUUID()}.${extension}`,
              {
                type: file.type,
              }
            );
            validFiles.push(newFile);
          }
        });

        // Show errors if any
        Object.entries(errors).forEach(([filename, error]) => {
          toast.error(`${filename}: ${error}`);
        });

        // Create previews and add to attachments
        setAttachments((prev) => [
          ...prev,
          ...validFiles.map((file) => ({
            id: crypto.randomUUID(),
            file,
            isUploading: true,
            preview: file.type.startsWith("application/")
              ? URL.createObjectURL(file)
              : undefined,
            progress: 0,
          })),
        ]);

        return validFiles;
      },
      onUploadProgress: (progress) => {
        setAttachments((prev) =>
          prev.map((a) => (a.isUploading ? { ...a, progress } : a))
        );
      },
      onUploadError: (error) => {
        setAttachments((prev) =>
          prev.map((a) =>
            a.isUploading
              ? { ...a, isUploading: false, error: error.message }
              : a
          )
        );
        toast.error(error.message);
      },
      onClientUploadComplete: (res) => {
        setAttachments((prev) =>
          prev.map((a) => {
            const uploadResult = res.find((r) => r.name === a.file.name);
            if (!uploadResult) {
              return a;
            }

            return {
              ...a,
              mediaId: uploadResult.serverData.mediaId,
              isUploading: false,
              progress: 100,
            };
          })
        );
      },
    }
  );

  const handleStartUpload = useCallback(
    (files: File[]) => {
      if (isUploading) {
        toast.error("Please wait for the current upload to finish.");
        return;
      }

      if (attachments.length + files.length > 2) {
        toast.error("You can only upload up to 2 attachments per post.");
        return;
      }

      startUpload(files);
    },
    [attachments.length, isUploading, startUpload]
  );

  const removeAttachment = useCallback((attachmentId: string) => {
    setAttachments((prev) => {
      const attachment = prev.find((a) => a.id === attachmentId);
      if (attachment?.preview) {
        URL.revokeObjectURL(attachment.preview);
      }
      return prev.filter((a) => a.id !== attachmentId);
    });
  }, []);

  const reset = useCallback(() => {
    setAttachments((prev) => {
      prev.forEach((attachment) => {
        if (attachment.preview) {
          URL.revokeObjectURL(attachment.preview);
        }
      });
      return [];
    });
  }, []);

  const retryUpload = useCallback(
    (attachmentId: string) => {
      const attachment = attachments.find((a) => a.id === attachmentId);
      if (attachment?.error) {
        startUpload([attachment.file]);
      }
    },
    [attachments, startUpload]
  );

  return {
    startUpload: handleStartUpload,
    attachments,
    isUploading,
    routeConfig,
    removeAttachment,
    retryUpload,
    reset,
  };
}
