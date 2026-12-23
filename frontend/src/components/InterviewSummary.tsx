import {
  Trophy,
  CheckCircle2,
  TrendingUp,
  BookOpen,
  RotateCcw,
  MessageSquare,
  BarChart3,
} from "lucide-react";

import type {
  InterviewSummaryResponse,
  InterviewTurn,
} from "../types/interview";

interface InterviewSummaryProps {
  summary: InterviewSummaryResponse;
  history: InterviewTurn[];
  targetRole: string;
  onRestart: () => void;
}

function getScoreColor(score: number) {
  if (score >= 75) return "text-green-400";
  if (score >= 50) return "text-amber-400";

  return "text-red-400";
}

function getProgressColor(score: number) {
  if (score >= 75) return "bg-green-500";
  if (score >= 50) return "bg-amber-500";

  return "bg-red-500";
}

function getPerformanceLabel(score: number) {
  if (score >= 75) return "Strong Performance";
  if (score >= 50) return "Room for Improvement";

  return "More Preparation Needed";
}

export default function InterviewSummary({
  summary,
  history,
  targetRole,
  onRestart,
}: InterviewSummaryProps) {
  const score = summary.overall_score;

  const radius = 54;
  const circumference = 2 * Math.PI * radius;

  const strokeOffset = circumference - (score / 100) * circumference;

  return (
    <div className="space-y-6">
      {/* Interview completion overview */}
      <section className="rounded-xl border border-slate-800 bg-slate-900 p-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-500/10">
          <Trophy size={32} className="text-amber-400" />
        </div>

        <h2 className="mt-5 text-2xl font-bold text-white">
          Interview Completed!
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          {targetRole} · {history.length} questions completed
        </p>

        {/* Overall score */}
        <div className="relative mx-auto mt-8 h-40 w-40">
          <svg
            viewBox="0 0 128 128"
            className="h-full w-full -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx="64"
              cy="64"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="9"
              className="text-slate-800"
            />

            <circle
              cx="64"
              cy="64"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeOffset}
              className={getScoreColor(score)}
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold text-white">{score}</span>

            <span className="mt-1 text-xs text-slate-400">Overall Score</span>
          </div>
        </div>

        <p className={`mt-4 font-semibold ${getScoreColor(score)}`}>
          {getPerformanceLabel(score)}
        </p>

        <p className="mx-auto mt-4 max-w-2xl whitespace-pre-wrap text-sm leading-relaxed text-slate-300">
          {summary.performance_summary}
        </p>
      </section>

      {/* Question-wise performance */}
      <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div className="flex items-center gap-2">
          <BarChart3 size={22} className="text-blue-400" />

          <h3 className="text-lg font-semibold text-white">
            Question-wise Performance
          </h3>
        </div>

        <p className="mt-2 text-sm text-slate-400">
          Review how you performed throughout the interview.
        </p>

        <div className="mt-6 space-y-5">
          {history.map((turn, index) => (
            <div
              key={index}
              className="rounded-lg border border-slate-800 bg-slate-950/50 p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-white">
                    Question {index + 1}
                  </span>

                  <span className="rounded-full bg-slate-800 px-2 py-1 text-xs text-slate-400">
                    {turn.question.category}
                  </span>

                  <span className="text-xs text-slate-500">
                    {turn.question.difficulty}
                  </span>
                </div>

                <span
                  className={`shrink-0 text-sm font-semibold ${getScoreColor(
                    turn.evaluation.score,
                  )}`}
                >
                  {turn.evaluation.score}/100
                </span>
              </div>

              <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-300">
                {turn.question.question}
              </p>

              <div
                role="progressbar"
                aria-label={`Question ${index + 1} score`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={turn.evaluation.score}
                className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800"
              >
                <div
                  className={`h-full rounded-full ${getProgressColor(
                    turn.evaluation.score,
                  )}`}
                  style={{
                    width: `${turn.evaluation.score}%`,
                  }}
                />
              </div>

              {/* Expandable answer review */}
              <details className="mt-4 border-t border-slate-800 pt-3">
                <summary className="cursor-pointer text-xs font-medium text-blue-400 hover:text-blue-300">
                  Review Answer and Feedback
                </summary>

                <div className="mt-4 space-y-4">
                  <div>
                    <h4 className="text-xs font-semibold text-slate-400">
                      Your Answer
                    </h4>

                    <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-300">
                      {turn.answer}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-slate-400">
                      AI Feedback
                    </h4>

                    <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-300">
                      {turn.evaluation.feedback}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-blue-400">
                      Suggested Answer
                    </h4>

                    <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-300">
                      {turn.evaluation.suggested_answer}
                    </p>
                  </div>
                </div>
              </details>
            </div>
          ))}
        </div>
      </section>

      {/* Strengths and weaknesses */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-xl border border-green-500/20 bg-green-500/5 p-6">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={22} className="text-green-400" />

            <h3 className="font-semibold text-green-400">Your Strengths</h3>
          </div>

          {summary.strengths.length > 0 ? (
            <ul className="mt-5 list-disc space-y-3 pl-4 text-sm leading-relaxed text-slate-300">
              {summary.strengths.map((strength, index) => (
                <li key={index}>{strength}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-5 text-sm text-slate-400">
              No specific strengths identified.
            </p>
          )}
        </section>

        <section className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-6">
          <div className="flex items-center gap-2">
            <TrendingUp size={22} className="text-amber-400" />

            <h3 className="font-semibold text-amber-400">Areas to Improve</h3>
          </div>

          {summary.weaknesses.length > 0 ? (
            <ul className="mt-5 list-disc space-y-3 pl-4 text-sm leading-relaxed text-slate-300">
              {summary.weaknesses.map((weakness, index) => (
                <li key={index}>{weakness}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-5 text-sm text-slate-400">
              No major weaknesses identified.
            </p>
          )}
        </section>
      </div>

      {/* Recommended preparation topics */}
      <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div className="flex items-center gap-2">
          <BookOpen size={22} className="text-blue-400" />

          <h3 className="text-lg font-semibold text-white">
            Recommended Preparation Topics
          </h3>
        </div>

        <p className="mt-2 text-sm text-slate-400">
          Focus on these topics before your next interview.
        </p>

        {summary.recommended_topics.length > 0 ? (
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {summary.recommended_topics.map((topic, index) => (
              <div
                key={index}
                className="flex items-start gap-3 rounded-lg border border-slate-800 bg-slate-950 p-4"
              >
                <BookOpen size={16} className="mt-0.5 shrink-0 text-blue-400" />

                <p className="text-sm leading-relaxed text-slate-300">
                  {topic}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-5 text-sm text-slate-400">
            No additional preparation topics recommended.
          </p>
        )}
      </section>

      {/* Final feedback */}
      <section className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-6">
        <div className="flex items-center gap-2">
          <MessageSquare size={22} className="text-blue-400" />

          <h3 className="font-semibold text-blue-400">Final Feedback</h3>
        </div>

        <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-slate-300">
          {summary.final_feedback}
        </p>
      </section>

      <p className="text-center text-xs leading-relaxed text-slate-500">
        This evaluation is AI-generated and intended for practice. It does not
        represent an actual employer's hiring decision.
      </p>

      {/* Restart interview */}
      <button
        type="button"
        onClick={onRestart}
        className="flex w-full items-center justify-center
          gap-2 rounded-xl bg-blue-600 px-6 py-4
          font-medium text-white transition-colors
          hover:bg-blue-500"
      >
        <RotateCcw size={18} />
        Start Another Interview
      </button>
    </div>
  );
}
