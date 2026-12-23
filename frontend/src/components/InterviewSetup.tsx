import {
  CheckCircle2,
  CircleAlert,
  FileText,
  BriefcaseBusiness,
  Building2,
  MessagesSquare,
  Sparkles,
  Play,
  Loader2,
} from "lucide-react";

interface InterviewSetupProps {
  resumeReady: boolean;
  resumeName?: string;
  jobDescriptionReady: boolean;
  companyName?: string;
  totalQuestions: number;
  loading: boolean;
  onQuestionCountChange: (count: number) => void;
  onStart: () => void;
}

const questionOptions = [
  {
    count: 5,
    label: "Quick Practice",
  },
  {
    count: 10,
    label: "Standard",
  },
  {
    count: 15,
    label: "Full Interview",
  },
];

export default function InterviewSetup({
  resumeReady,
  resumeName,
  jobDescriptionReady,
  companyName,
  totalQuestions,
  loading,
  onQuestionCountChange,
  onStart,
}: InterviewSetupProps) {
  const canStart = resumeReady && jobDescriptionReady && !loading;

  const preparationItems = [
    {
      icon: FileText,
      title: "Resume",
      description: resumeReady
        ? resumeName || "Resume successfully extracted"
        : "Upload your resume in the Analysis page",
      ready: resumeReady,
      optional: false,
    },
    {
      icon: BriefcaseBusiness,
      title: "Job Description",
      description: jobDescriptionReady
        ? "Target role requirements available"
        : "Enter a job description in the Analysis page",
      ready: jobDescriptionReady,
      optional: false,
    },
    {
      icon: Building2,
      title: "Company Intelligence",
      description: companyName
        ? `Research available for ${companyName}`
        : "Company research is optional",
      ready: Boolean(companyName),
      optional: true,
    },
  ];

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
      {/* Setup heading */}
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-lg bg-blue-500/10 p-3">
          <MessagesSquare size={24} className="text-blue-400" />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white">
            Configure Your Interview
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Review your preparation before starting.
          </p>
        </div>
      </div>

      {/* Preparation readiness */}
      <div className="space-y-3">
        {preparationItems.map(
          ({ icon: Icon, title, description, ready, optional }) => (
            <div
              key={title}
              className="flex items-center gap-4 rounded-lg
                border border-slate-800 bg-slate-950/50 p-4"
            >
              <Icon size={21} className="shrink-0 text-slate-400" />

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-medium text-white">{title}</h3>

                <p className="mt-1 break-words text-xs text-slate-400">
                  {description}
                </p>
              </div>

              {ready ? (
                <div className="flex items-center gap-1.5 text-xs text-green-400">
                  <CheckCircle2 size={16} />
                  Ready
                </div>
              ) : optional ? (
                <span className="text-xs text-slate-500">Optional</span>
              ) : (
                <div className="flex items-center gap-1.5 text-xs text-amber-400">
                  <CircleAlert size={16} />
                  Required
                </div>
              )}
            </div>
          ),
        )}
      </div>

      {/* Interview length */}
      <div className="mt-8">
        <h3 className="text-sm font-semibold text-white">
          Number of Questions
        </h3>

        <p className="mt-1 text-xs text-slate-400">
          Choose the length of your mock interview.
        </p>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {questionOptions.map(({ count, label }) => (
            <button
              key={count}
              type="button"
              disabled={loading}
              aria-pressed={totalQuestions === count}
              onClick={() => onQuestionCountChange(count)}
              className={`rounded-xl border p-4 text-center
                transition-colors disabled:opacity-50 ${
                  totalQuestions === count
                    ? "border-blue-500 bg-blue-500/10"
                    : "border-slate-800 bg-slate-950 hover:border-slate-600"
                }`}
            >
              <span className="block text-2xl font-bold text-white">
                {count}
              </span>

              <span className="mt-1 block text-xs text-slate-400">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Adaptive interview information */}
      <div
        className="mt-6 flex items-start gap-3 rounded-lg
        border border-blue-500/20 bg-blue-500/5 p-4"
      >
        <Sparkles size={20} className="shrink-0 text-blue-400" />

        <p className="text-sm leading-relaxed text-slate-300">
          Your interview questions and difficulty adapt to your resume, job
          description, available company research and previous answers.
        </p>
      </div>

      {/* Start interview */}
      <button
        type="button"
        disabled={!canStart}
        onClick={onStart}
        className="mt-6 flex w-full items-center justify-center
          gap-2 rounded-xl bg-blue-600 px-6 py-4
          font-medium text-white transition-colors
          hover:bg-blue-500 disabled:cursor-not-allowed
          disabled:opacity-40"
      >
        {loading ? (
          <>
            <Loader2 size={20} className="animate-spin" />
            Preparing Your Interview...
          </>
        ) : (
          <>
            <Play size={18} />
            Start Interview
          </>
        )}
      </button>

      {loading && (
        <p role="status" className="mt-3 text-center text-sm text-slate-400">
          AI is reviewing your profile and generating your first interview
          question.
        </p>
      )}
    </section>
  );
}
