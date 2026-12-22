
import { useRef } from "react";
import {
  UploadCloud,
  FileText,
  CheckCircle2,
  Loader2,
  X,
} from "lucide-react";

import type { ResumeExtractionResponse } from "../types/resume";

interface ResumeUploadProps {
  resume: ResumeExtractionResponse | null;
  uploading: boolean;
  disabled: boolean;
  onUpload: (file: File) => void;
  onRemove: () => void;
}

export default function ResumeUpload({
  resume,
  uploading,
  disabled,
  onUpload,
  onRemove,
}: ResumeUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <section className="rounded-xl border border-slate-800
      bg-slate-900 p-6">

      <h2 className="text-lg font-semibold text-white">
        Upload Resume
      </h2>

      <p className="mb-5 mt-2 text-sm text-slate-400">
        Upload your resume in PDF format.
      </p>

      <input
        ref={inputRef}
        type="file"
        accept=".pdf,application/pdf"
        className="hidden"
        disabled={disabled || uploading}
        onChange={(event) => {
          const file = event.target.files?.[0];

          if (file) {
            onUpload(file);
          }

          event.target.value = "";
        }}
      />

      {uploading ? (
        <div className="flex min-h-52 flex-col items-center
          justify-center rounded-xl border border-slate-700
          bg-slate-950/50 p-6">

          <Loader2
            size={32}
            className="mb-4 animate-spin text-blue-400"
          />

          <p className="font-medium text-white">
            Extracting your resume...
          </p>

          <p className="mt-2 text-center text-sm text-slate-400">
            This may take a little longer for scanned PDFs.
          </p>
        </div>
      ) : resume ? (
        <div className="rounded-xl border border-emerald-500/20
          bg-emerald-500/5 p-5">

          <div className="flex items-start gap-3">
            <FileText
              size={26}
              className="shrink-0 text-emerald-400"
            />

            <div className="min-w-0 flex-1">
              <p className="break-all font-medium text-white">
                {resume.filename}
              </p>

              <p className="mt-1 text-sm text-emerald-400">
                Successfully extracted
              </p>
            </div>

            <button
              type="button"
              onClick={onRemove}
              disabled={disabled}
              aria-label="Remove resume"
              className="rounded-lg p-2 text-slate-400
                hover:bg-slate-800 hover:text-white
                disabled:opacity-50"
            >
              <X size={18} />
            </button>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-slate-950/60 p-3">
              <p className="text-xs text-slate-400">Pages</p>
              <p className="mt-1 text-lg font-semibold">
                {resume.page_count}
              </p>
            </div>

            <div className="rounded-lg bg-slate-950/60 p-3">
              <p className="text-xs text-slate-400">Words</p>
              <p className="mt-1 text-lg font-semibold">
                {resume.word_count}
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2
            text-xs text-slate-400">
            <CheckCircle2
              size={15}
              className="text-emerald-400"
            />

            Extraction method: {resume.extraction_method}
          </div>
        </div>
      ) : (
        <button
          type="button"
          disabled={disabled}
          onClick={() => inputRef.current?.click()}
          className="flex min-h-52 w-full flex-col
            items-center justify-center rounded-xl
            border-2 border-dashed border-slate-700
            bg-slate-950/40 p-6 transition-colors
            hover:border-blue-500 hover:bg-blue-500/5
            disabled:opacity-50"
        >
          <UploadCloud
            size={36}
            className="mb-4 text-blue-400"
          />

          <span className="font-medium text-white">
            Click to upload your resume
          </span>

          <span className="mt-2 text-sm text-slate-400">
            PDF only · Maximum 5 MB
          </span>
        </button>
      )}
    </section>
  );
}
