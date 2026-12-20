"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Eye,
  FileText,
  Loader2,
  RefreshCw,
  Trash2,
  UploadCloud,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { notify } from "@/utils";

interface PdfUploaderProps {
  value?: string;
  pdfPublicId?: string;
  onChange: (url: string, public_id?: string, file?: File) => void;
  onFileSelect?: (file: File) => void;
  uploadEndpoint?: string;
  maxSize?: number; // in MB
  disabled?: boolean;
}

const defaultUploadEndpoint =
  process.env.NODE_ENV === "development"
    ? `${process.env.NEXT_PUBLIC_DEV_API_BASE_URL}/upload`
    : `${process.env.NEXT_PUBLIC_API_BASE_URL}/upload`;

export const PdfUploader = ({
  value,
  pdfPublicId: initialPublicId,
  onChange,
  onFileSelect,
  uploadEndpoint = defaultUploadEndpoint,
  maxSize = 4,
  disabled = false,
}: PdfUploaderProps) => {
  const [fileUrl, setFileUrl] = useState<string | null>(value || null);
  const [pdfPublicId, setPdfPublicId] = useState<string>(initialPublicId || "");
  const [fileName, setFileName] = useState<string>("");
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setFileUrl(value || null);
    setPdfPublicId(initialPublicId || "");

    if (value) {
      try {
        const urlParts = value.split("/");
        const lastPart = urlParts[urlParts.length - 1];
        setFileName(decodeURIComponent(lastPart) || "Document.pdf");
      } catch {
        setFileName("Document.pdf");
      }
    } else {
      setFileName("");
    }
  }, [value, initialPublicId]);

  const handleFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Allow selecting the same file again
    e.target.value = "";
    setError(null);

    const isPdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      const msg = "Please upload a valid PDF document.";
      setError(msg);
      notify.error(msg);
      return;
    }

    const maxBytes = maxSize * 1024 * 1024;
    if (file.size > maxBytes) {
      const msg = `PDF file exceeds the ${maxSize}MB limit.`;
      setError(msg);
      notify.error(msg);
      return;
    }

    const previousPublicId = pdfPublicId;
    setFileName(file.name);
    onFileSelect?.(file);

    const formData = new FormData();
    formData.append("file", file);

    setUploading(true);
    setProgress(0);

    try {
      const data = await new Promise<{ url: string; public_id: string }>(
        (resolve, reject) => {
          const xhr = new XMLHttpRequest();
          xhr.open("POST", uploadEndpoint);

          xhr.upload.onprogress = (event) => {
            if (event.lengthComputable) {
              setProgress(Math.round((event.loaded * 100) / event.total));
            }
          };

          xhr.onload = () => {
            if (xhr.status < 200 || xhr.status >= 300) {
              reject(new Error("PDF upload failed. Please try again."));
              return;
            }

            try {
              const result = JSON.parse(xhr.responseText);
              const url = result.url || result.data?.url || result.fileUrl;
              const publicId =
                result.public_id || result.data?.public_id || "";

              if (!url) {
                reject(
                  new Error(
                    "Upload response is missing PDF document URL.",
                  ),
                );
                return;
              }

              resolve({ url, public_id: publicId });
            } catch {
              reject(
                new Error("Invalid response from the upload endpoint."),
              );
            }
          };

          xhr.onerror = () =>
            reject(
              new Error(
                xhr.status === 0
                  ? `Upload failed. Ensure the file is under ${maxSize}MB.`
                  : "Network error during PDF upload.",
              ),
            );
          xhr.onabort = () =>
            reject(new Error("PDF upload was cancelled."));
          xhr.send(formData);
        },
      );

      if (previousPublicId && previousPublicId !== data.public_id) {
        fetch("/api/delete-image", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            public_id: previousPublicId,
            resource_type: "raw",
          }),
        }).catch(() => {});
      }

      setPdfPublicId(data.public_id);
      setFileUrl(data.url);
      onChange(data.url, data.public_id, file);
      notify.success("PDF uploaded successfully.");
    } catch (err) {
      setFileUrl(value || null);
      if (!value) setFileName("");
      const message =
        err instanceof Error ? err.message : "Failed to upload PDF.";
      setError(message);
      notify.error(message);
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  const removePdf = async () => {
    if (uploading || deleting || disabled) return;

    if (!pdfPublicId) {
      setFileUrl(null);
      setFileName("");
      setError(null);
      onChange("", "");
      return;
    }

    setDeleting(true);

    try {
      await fetch("/api/delete-image", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          public_id: pdfPublicId,
          resource_type: "raw",
        }),
      });

      setFileUrl(null);
      setPdfPublicId("");
      setFileName("");
      setError(null);
      onChange("", "");
      notify.success("PDF document removed.");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to remove PDF.";
      notify.error(message);
    } finally {
      setDeleting(false);
    }
  };

  const openPdf = () => {
    if (fileUrl) {
      window.open(fileUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="w-full">
      <Card className="flex w-full flex-col justify-center rounded-2xl border-2 border-dashed border-line-strong bg-surface-card p-5 transition-colors hover:border-brand/40">
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          disabled={disabled || uploading || deleting}
          onChange={handleFileChange}
        />

        {uploading ? (
          <div className="flex flex-col items-center justify-center gap-3 py-6 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-brand" />
            <div className="w-full max-w-xs space-y-1.5">
              <Progress value={progress} className="h-2 w-full" />
              <p className="text-xs font-semibold text-heading">
                Uploading PDF... {progress}%
              </p>
            </div>
          </div>
        ) : fileUrl ? (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand border border-brand/20">
                <FileText className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1">
                <p
                  className="truncate text-sm font-semibold text-heading"
                  title={fileName}
                >
                  {fileName || "Uploaded PDF"}
                </p>
                <div className="flex items-center gap-2 text-xs text-subtle">
                  <span className="font-semibold text-hl-text uppercase text-[10px] tracking-wider">
                    PDF Document
                  </span>
                  <span>·</span>
                  <span>Ready</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 pt-2 sm:pt-0">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={openPdf}
                className="h-8 gap-1.5 rounded-lg border-line text-xs font-semibold text-heading hover:text-brand cursor-pointer"
              >
                <Eye className="h-3.5 w-3.5" />
                View PDF
              </Button>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => inputRef.current?.click()}
                disabled={disabled || deleting}
                className="h-8 gap-1.5 rounded-lg border-line text-xs font-semibold cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Replace
              </Button>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={removePdf}
                disabled={disabled || deleting}
                aria-label="Remove PDF"
                className="h-8 rounded-lg border-danger/30 text-xs font-semibold text-danger hover:bg-danger/10 cursor-pointer"
              >
                {deleting ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Trash2 className="h-3.5 w-3.5" />
                )}
              </Button>
            </div>
          </div>
        ) : (
          <div
            onClick={() => !disabled && inputRef.current?.click()}
            className="flex cursor-pointer flex-col items-center justify-center gap-2 py-6 text-center group"
          >
            <div className="flex size-12 items-center justify-center rounded-2xl bg-brand/10 text-brand transition-transform group-hover:scale-105">
              <UploadCloud className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-heading group-hover:text-brand transition-colors">
                Click to upload PDF
              </p>
              <p className="mt-0.5 text-xs text-subtle">
                PDF only (Max: {maxSize}MB)
              </p>
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-[11px] font-medium text-subtle">
              <AlertCircle className="h-3 w-3" />
              Securely uploaded for review
            </div>
          </div>
        )}
      </Card>

      {error && <p className="mt-2 text-xs font-medium text-danger">{error}</p>}
    </div>
  );
};
