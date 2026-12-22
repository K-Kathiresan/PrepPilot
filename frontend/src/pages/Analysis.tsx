
import { useState } from "react";
import {
  Sparkles,
  Loader2,
  AlertCircle,
} from "lucide-react";

import ResumeUpload from "../components/ResumeUpload";
import AnalysisResult from "../components/AnalysisResult";

import { uploadResume } from "../services/resumeService";
import { analyzeResume } from "../services/analysisService";
import { getApiErrorMessage } from "../services/api";

import type { ResumeExtractionResponse } from "../types/resume";
import type { AnalysisResponse } from "../types/analysis";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export default function Analysis() {
  const [resume, setResume] =
    useState<ResumeExtractionResponse | null>(null);

  const [jobDescription, setJobDescription] = useState("");

  const [result, setResult] =
    useState<AnalysisResponse | null>(null);

  const [uploading, setUploading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState("");

  const canAnalyze =
    Boolean(resume?.extracted_text.trim()) &&
    jobDescription.trim().length > 0 &&
    !uploading &&
    !analyzing;

  async function handleUpload(file: File) {
    setError("");

    if (
      file.type !== "application/pdf" &&
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Only PDF files are supported.");
      return;
    }

    if (file.size === 0) {
      setError("Uploaded file is empty.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("File size must not exceed 5 MB.");
      return;
    }

    setUploading(true);
    setResume(null);
    setResult(null);

    try {
      const response = await uploadResume(file);
      setResume(response);
    } catch (error) {
      setError(getApiErrorMessage(error));
    } finally {
      setUploading(false);
    }
  }

  function handleRemoveResume() {
    setResume(null);
    setResult(null);
    setError("");
  }

  async function handleAnalyze() {
    if (!resume || !canAnalyze) {
      return;
    }

    setError("");
    setResult(null);
    setAnalyzing(true);

    try {
      const response = await analyzeResume({
        resume_text: resume.extracted_text,
        job_description: jobDescription.trim(),
      });

      setResult(response);
    } catch (error) {
      setError(getApiErrorMessage(error));
    } finally {
      setAnalyzing(false);
    }
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">

      {/* Introduction */}
      <section>
        <h1 className="text-2xl font-semibold text-white">
          Understand your job readiness
        </h1>

        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          Upload your resume and paste the job description
          to discover your strengths, skill gaps and
          personalized preparation priorities.
        </p>
      </section>

      {/* Input workspace */}
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <ResumeUpload
          resume={resume}
          uploading={uploading}
          disabled={analyzing}
          onUpload={handleUpload}
          onRemove={handleRemoveResume}
        />

        <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">

          <h2 className="text-lg font-semibold text-white">
            Job Description
          </h2>

          <p className="mb-5 mt-2 text-sm text-slate-400">
            Paste the requirements of your target role.
          </p>

          <textarea
            value={jobDescription}
            disabled={analyzing}
            onChange={(event) => {
              setJobDescription(event.target.value);
              setResult(null);
              setError("");
            }}
            placeholder="Paste the complete job description here..."
            className="min-h-52 w-full resize-y rounded-xl
              border border-slate-700 bg-slate-950 p-4
              text-sm leading-relaxed text-slate-200
              outline-none transition-colors
              placeholder:text-slate-600
              focus:border-blue-500
              disabled:opacity-60"
          />

          <div className="mt-2 text-right text-xs text-slate-500">
            {jobDescription.length} characters
          </div>
        </section>
      </div>

      {/* Error message */}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl
            border border-red-500/30 bg-red-500/10
            p-4 text-sm text-red-300"
        >
          <AlertCircle size={20} className="shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {/* Analysis button */}
      <div className="flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={handleAnalyze}
          disabled={!canAnalyze}
          className="flex w-full items-center justify-center
            gap-2 rounded-xl bg-blue-600 px-6 py-4
            font-medium text-white transition-colors
            hover:bg-blue-500
            disabled:cursor-not-allowed
            disabled:opacity-40"
        >
          {analyzing ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              Analyzing your profile...
            </>
          ) : (
            <>
              <Sparkles size={20} />
              Analyze My Profile
            </>
          )}
        </button>

        {analyzing && (
          <p
            role="status"
            className="text-center text-sm text-slate-400"
          >
            AI is comparing your resume with the job
            requirements and generating your preparation plan.
          </p>
        )}
      </div>

      {/* Complete analysis results */}
      {result && <AnalysisResult result={result} />}

    </div>
  );
}
