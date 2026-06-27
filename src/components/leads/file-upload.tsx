"use client";

import { useRef, useState } from "react";
import { FileText, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MAX_FILES = 5;
const MAX_SIZE_MB = 5;

interface FileUploadProps {
  files: File[];
  onChange: (files: File[]) => void;
}

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function FileUpload({ files, onChange }: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [rejectMessage, setRejectMessage] = useState("");

  function handleSelect(selected: FileList | null) {
    if (!selected) return;
    setRejectMessage("");

    const next = [...files];
    const rejected: string[] = [];

    for (const file of Array.from(selected)) {
      if (next.length >= MAX_FILES) {
        rejected.push(`Maximum ${MAX_FILES} files allowed`);
        break;
      }
      if (file.size > MAX_SIZE_MB * 1024 * 1024) {
        rejected.push(`"${file.name}" exceeds ${MAX_SIZE_MB}MB`);
        continue;
      }
      if (!next.some((f) => f.name === file.name && f.size === file.size)) {
        next.push(file);
      }
    }

    if (rejected.length > 0) {
      setRejectMessage(rejected.join(". "));
    }
    onChange(next);
  }

  function removeFile(index: number) {
    onChange(files.filter((_, i) => i !== index));
  }

  return (
    <div>
      <p className="mb-2 text-sm font-medium text-muted-strong">
        Upload Files <span className="text-muted-subtle">(Optional)</span>
      </p>
      <p className="mb-4 text-xs text-muted-subtle">
        PDF, Word, Excel, images, or text — up to {MAX_FILES} files, {MAX_SIZE_MB}MB each
      </p>

      {rejectMessage && (
        <p className="mb-4 text-xs text-amber-400">{rejectMessage}</p>
      )}

      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-border-strong bg-card px-6 py-10 transition-colors hover:border-violet-500/40 hover:bg-violet-500/5"
        )}
      >
        <Upload className="mb-3 h-8 w-8 text-primary" />
        <p className="text-sm font-medium text-foreground">Drop files here or click to browse</p>
        <p className="mt-1 text-xs text-muted-subtle">RFPs, briefs, sample documents</p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mt-4"
          onClick={(e) => {
            e.stopPropagation();
            inputRef.current?.click();
          }}
        >
          Choose Files
        </Button>
      </div>

      <input
        ref={inputRef}
        type="file"
        multiple
        className="hidden"
        accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg,.txt,.csv"
        onChange={(e) => {
          handleSelect(e.target.files);
          e.target.value = "";
        }}
      />

      {files.length > 0 && (
        <ul className="mt-4 space-y-2">
          {files.map((file, index) => (
            <li
              key={`${file.name}-${index}`}
              className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3"
            >
              <div className="flex min-w-0 items-center gap-3">
                <FileText className="h-4 w-4 shrink-0 text-primary" />
                <div className="min-w-0">
                  <p className="truncate text-sm text-foreground">{file.name}</p>
                  <p className="text-xs text-muted-subtle">{formatSize(file.size)}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => removeFile(index)}
                className="ml-2 rounded-full p-1 text-muted-subtle transition-colors hover:bg-card-hover hover:text-foreground"
                aria-label={`Remove ${file.name}`}
              >
                <X className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
