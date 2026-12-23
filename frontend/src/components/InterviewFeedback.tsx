import {
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Lightbulb,
  ClipboardCheck,
  Loader2,
  Trophy,
} from "lucide-react";

import type { InterviewTurn } from "../types/interview";

interface InterviewFeedbackProps {
  turn: InterviewTurn;
  questionsCompleted: number;
  totalQuestions: number;
  interviewCompleted: boolean;
  loading: boolean;
  onContinue: () => void;
}

function getScoreStyle(score: number) {
  if (score >= 75) {
    return {
      text: "text-green-400",
      background: "bg-green-500/10",
      border: "border-green-500/20",
      label: "Strong Answer",
    };
  }

  if (score >= 50) {
    return {
      text: "text-amber-400",
      background: "bg-amber-500/10",
      border: "border-amber-500/20",
      label: "Room for Improvement",
    };
  }

  return {
    text: "text-red-400",
    background: "bg-red-500/10",
    border: "border-red-500/20",
    label: "Needs More Practice",
  };
}

export default function InterviewFeedback({
  turn,
  questionsCompleted,
  totalQuestions,
  interviewCompleted,
  loading,
  onContinue,
}: InterviewFeedbackProps) {
  const { question, answer, evaluation } = turn;

  const scoreStyle = getScoreStyle(evaluation.score);

  const progress = (questionsCompleted / totalQuestions) * 100;

  return (
    <div className="space-y-6">
      {/* Evaluation overview */}
      <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-500/10 p-3">
              <ClipboardCheck size={24} className="text-blue-400" />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-white">
                Answer Evaluation
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Question {questionsCompleted} of {totalQuestions} completed
              </p>
            </div>
          </div>

          <div
            className={`rounded-xl border px-6 py-4 text-center
              ${scoreStyle.background}
              ${scoreStyle.border}`}
          >
            <p className={`text-3xl font-bold ${scoreStyle.text}`}>
              {evaluation.score}
              <span className="text-sm font-normal text-slate-400">/100</span>
            </p>

            <p className={`mt-1 text-xs ${scoreStyle.text}`}>
              {scoreStyle.label}
            </p>
          </div>
        </div>

        {/* Progress */}
        <div
          role="progressbar"
          aria-label="Interview progress"
          aria-valuemin={0}
          aria-valuemax={totalQuestions}
          aria-valuenow={questionsCompleted}
          className="mt-6 h-2 overflow-hidden rounded-full bg-slate-800"
        >
          <div
            className="h-full rounded-full bg-blue-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="mt-2 text-right text-xs text-slate-500">
          {Math.round(progress)}% completed
        </p>
      </section>

      {/* Question and submitted answer */}
      <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Previous Question
        </p>

        <h3 className="mt-3 whitespace-pre-wrap font-semibold leading-relaxed text-white">
          {question.question}
        </h3>

        <div className="mt-5 rounded-lg border border-slate-800 bg-slate-950 p-4">
          <h4 className="text-xs font-semibold text-slate-400">Your Answer</h4>

          <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-300">
            {answer}
          </p>
        </div>
      </section>

      {/* AI feedback */}
      <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <h3 className="text-lg font-semibold text-white">AI Feedback</h3>

        <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-300">
          {evaluation.feedback}
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {/* Strengths */}
          <div className="rounded-xl border border-green-500/20 bg-green-500/5 p-5">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={20} className="text-green-400" />

              <h4 className="font-semibold text-green-400">Strengths</h4>
            </div>

            {evaluation.strengths.length > 0 ? (
              <ul className="mt-4 list-disc space-y-3 pl-4 text-sm leading-relaxed text-slate-300">
                {evaluation.strengths.map((strength, index) => (
                  <li key={index}>{strength}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm text-slate-400">
                No specific strengths identified for this answer.
              </p>
            )}
          </div>

          {/* Improvements */}
          <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-5">
            <div className="flex items-center gap-2">
              <TrendingUp size={20} className="text-amber-400" />

              <h4 className="font-semibold text-amber-400">
                Areas for Improvement
              </h4>
            </div>

            {evaluation.improvements.length > 0 ? (
              <ul className="mt-4 list-disc space-y-3 pl-4 text-sm leading-relaxed text-slate-300">
                {evaluation.improvements.map((improvement, index) => (
                  <li key={index}>{improvement}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm text-slate-400">
                No major improvements identified.
              </p>
            )}
          </div>
        </div>

        {/* Suggested answer */}
        <div className="mt-6 rounded-xl border border-blue-500/20 bg-blue-500/5 p-5">
          <div className="flex items-center gap-2">
            <Lightbulb size={20} className="text-blue-400" />

            <h4 className="font-semibold text-blue-400">Suggested Answer</h4>
          </div>

          <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-300">
            {evaluation.suggested_answer}
          </p>

          <p className="mt-4 border-t border-blue-500/10 pt-3 text-xs text-slate-500">
            Use this answer as a learning reference rather than memorizing it
            word for word.
          </p>
        </div>
      </section>

      {/* Continue interview */}
      <button
        type="button"
        disabled={loading}
        onClick={onContinue}
        className="flex w-full items-center justify-center
          gap-2 rounded-xl bg-blue-600 px-6 py-4
          font-medium text-white transition-colors
          hover:bg-blue-500 disabled:cursor-not-allowed
          disabled:opacity-40"
      >
        {loading ? (
          <>
            <Loader2 size={20} className="animate-spin" />
            Preparing Your Interview Summary...
          </>
        ) : interviewCompleted ? (
          <>
            <Trophy size={20} />
            View Interview Summary
          </>
        ) : (
          <>
            Next Question
            <ArrowRight size={18} />
          </>
        )}
      </button>

      {loading && (
        <p role="status" className="text-center text-sm text-slate-400">
          AI is reviewing your complete interview performance.
        </p>
      )}
    </div>
  );
}
