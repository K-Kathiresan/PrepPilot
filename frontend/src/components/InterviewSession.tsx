import { ArrowRight, Loader2, MessagesSquare, Lightbulb } from "lucide-react";

import type {
  InterviewQuestion,
  QuestionCategory,
  QuestionDifficulty,
} from "../types/interview";

interface InterviewSessionProps {
  targetRole: string;
  question: InterviewQuestion;
  questionNumber: number;
  totalQuestions: number;
  answer: string;
  loading: boolean;
  onAnswerChange: (answer: string) => void;
  onSubmit: () => void;
}

const categoryStyles: Record<QuestionCategory, string> = {
  TECHNICAL: "bg-blue-500/10 text-blue-400",
  PROJECT: "bg-violet-500/10 text-violet-400",
  BEHAVIORAL: "bg-cyan-500/10 text-cyan-400",
  HR: "bg-pink-500/10 text-pink-400",
};

const difficultyStyles: Record<QuestionDifficulty, string> = {
  EASY: "bg-green-500/10 text-green-400",
  MEDIUM: "bg-amber-500/10 text-amber-400",
  HARD: "bg-red-500/10 text-red-400",
};

export default function InterviewSession({
  targetRole,
  question,
  questionNumber,
  totalQuestions,
  answer,
  loading,
  onAnswerChange,
  onSubmit,
}: InterviewSessionProps) {
  const completedQuestions = questionNumber - 1;

  const progress = (completedQuestions / totalQuestions) * 100;

  const wordCount = answer.trim() ? answer.trim().split(/\s+/).length : 0;

  const canSubmit = answer.trim().length > 0 && !loading;

  return (
    <div className="space-y-6">
      {/* Interview progress */}
      <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-500/10 p-3">
              <MessagesSquare size={24} className="text-blue-400" />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-white">{targetRole}</h2>

              <p className="mt-1 text-xs text-slate-400">
                AI Mock Interview · In Progress
              </p>
            </div>
          </div>

          <span className="text-sm font-medium text-blue-400">
            Question {questionNumber} of {totalQuestions}
          </span>
        </div>

        {/* Progress bar */}
        <div
          role="progressbar"
          aria-label="Interview progress"
          aria-valuemin={0}
          aria-valuemax={totalQuestions}
          aria-valuenow={completedQuestions}
          className="mt-5 h-2 overflow-hidden rounded-full bg-slate-800"
        >
          <div
            className="h-full rounded-full bg-blue-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="mt-2 text-right text-xs text-slate-500">
          {completedQuestions} of {totalQuestions} completed
        </p>
      </section>

      {/* Current question */}
      <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              categoryStyles[question.category]
            }`}
          >
            {question.category}
          </span>

          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              difficultyStyles[question.difficulty]
            }`}
          >
            {question.difficulty}
          </span>
        </div>

        <p className="mt-6 text-xs font-medium uppercase tracking-wider text-slate-500">
          Question {String(questionNumber).padStart(2, "0")}
        </p>

        <h3 className="mt-3 whitespace-pre-wrap text-xl font-semibold leading-relaxed text-white">
          {question.question}
        </h3>

        {/* Answer input */}
        <div className="mt-8 border-t border-slate-800 pt-6">
          <label
            htmlFor="interview-answer"
            className="block text-sm font-semibold text-white"
          >
            Your Answer
          </label>

          <p className="mt-1 text-xs text-slate-400">
            Respond as you would in a real interview.
          </p>

          <textarea
            id="interview-answer"
            value={answer}
            disabled={loading}
            onChange={(event) => onAnswerChange(event.target.value)}
            placeholder="Explain your answer in your own words..."
            className="mt-4 min-h-56 w-full resize-y rounded-xl
              border border-slate-700 bg-slate-950 p-4
              text-sm leading-relaxed text-slate-200
              outline-none transition-colors
              placeholder:text-slate-600
              focus:border-blue-500
              disabled:opacity-60"
          />

          <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
            <span>{wordCount} words</span>
            <span>{answer.length} characters</span>
          </div>
        </div>

        {/* Interview guidance */}
        <div className="mt-5 flex items-start gap-3 rounded-lg border border-slate-800 bg-slate-950/50 p-4">
          <Lightbulb size={18} className="shrink-0 text-amber-400" />

          <p className="text-xs leading-relaxed text-slate-400">
            Focus on clarity, relevant examples and your understanding of the
            topic rather than memorized answers.
          </p>
        </div>

        {/* Submit answer */}
        <button
          type="button"
          disabled={!canSubmit}
          onClick={onSubmit}
          className="mt-6 flex w-full items-center justify-center
            gap-2 rounded-xl bg-blue-600 px-6 py-4
            font-medium text-white transition-colors
            hover:bg-blue-500 disabled:cursor-not-allowed
            disabled:opacity-40"
        >
          {loading ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              Evaluating Your Answer...
            </>
          ) : (
            <>
              Submit Answer
              <ArrowRight size={18} />
            </>
          )}
        </button>

        {loading && (
          <p role="status" className="mt-3 text-center text-sm text-slate-400">
            AI is evaluating your response and preparing the next step of your
            interview.
          </p>
        )}
      </section>
    </div>
  );
}
