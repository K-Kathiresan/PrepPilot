
import {
  CheckCircle2,
  AlertCircle,
  Target,
  BookOpen,
  Eye,
  ScanText,
  ClipboardList,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import type { AnalysisResponse } from "../types/analysis";

interface AnalysisResultProps {
  result: AnalysisResponse;
}

interface SkillCardProps {
  title: string;
  description: string;
  skills: string[];
  icon: LucideIcon;
  variant: "success" | "warning" | "purple";
}

const skillStyles = {
  success: {
    icon: "text-emerald-400",
    chip: "border-emerald-500/20 bg-emerald-500/10 text-emerald-300",
  },
  warning: {
    icon: "text-amber-400",
    chip: "border-amber-500/20 bg-amber-500/10 text-amber-300",
  },
  purple: {
    icon: "text-violet-400",
    chip: "border-violet-500/20 bg-violet-500/10 text-violet-300",
  },
};

function SkillCard({
  title,
  description,
  skills,
  icon: Icon,
  variant,
}: SkillCardProps) {
  const styles = skillStyles[variant];

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Icon size={20} className={styles.icon} />
          <h3 className="font-semibold text-white">
            {title}
          </h3>
        </div>

        <span className="rounded-lg bg-slate-800 px-2.5 py-1 text-xs text-slate-300">
          {skills.length}
        </span>
      </div>

      <p className="mb-5 mt-2 text-sm text-slate-400">
        {description}
      </p>

      {skills.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {skills.map((skill, index) => (
            <span
              key={`${skill}-${index}`}
              className={`rounded-lg border px-3 py-1.5 text-sm ${styles.chip}`}
            >
              {skill}
            </span>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-500">
          No items identified in this category.
        </p>
      )}
    </section>
  );
}

interface PreparationCardProps {
  title: string;
  description: string;
  topics: string[];
  icon: LucideIcon;
  variant: "red" | "amber" | "green";
}

const preparationStyles = {
  red: {
    icon: "text-red-400",
    border: "border-red-500/20",
    number: "bg-red-500/10 text-red-400",
  },
  amber: {
    icon: "text-amber-400",
    border: "border-amber-500/20",
    number: "bg-amber-500/10 text-amber-400",
  },
  green: {
    icon: "text-emerald-400",
    border: "border-emerald-500/20",
    number: "bg-emerald-500/10 text-emerald-400",
  },
};

function PreparationCard({
  title,
  description,
  topics,
  icon: Icon,
  variant,
}: PreparationCardProps) {
  const styles = preparationStyles[variant];

  return (
    <section
      className={`rounded-xl border bg-slate-900 p-6 ${styles.border}`}
    >
      <div className="flex items-center gap-3">
        <div className={`rounded-lg p-2.5 ${styles.number}`}>
          <Icon size={22} />
        </div>

        <div>
          <h3 className={`font-semibold ${styles.icon}`}>
            {title}
          </h3>

          <p className="mt-1 text-xs text-slate-400">
            {description}
          </p>
        </div>
      </div>

      {topics.length > 0 ? (
        <div className="mt-6 space-y-4">
          {topics.map((topic, index) => (
            <div
              key={`${topic}-${index}`}
              className="flex items-start gap-3"
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-medium ${styles.number}`}
              >
                {index + 1}
              </span>

              <p className="text-sm leading-relaxed text-slate-300">
                {topic}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-5 text-sm text-slate-500">
          No preparation topics identified.
        </p>
      )}
    </section>
  );
}

export default function AnalysisResult({
  result,
}: AnalysisResultProps) {
  const score = Math.min(
    100,
    Math.max(0, result.match_score)
  );

  const circumference = 2 * Math.PI * 44;

  const scoreOffset =
    circumference - (score / 100) * circumference;

  return (
    <div className="space-y-6">

      {/* Success indicator */}
      <div
        role="status"
        className="flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4"
      >
        <CheckCircle2
          size={22}
          className="shrink-0 text-emerald-400"
        />

        <div>
          <h2 className="font-medium text-emerald-400">
            Analysis completed successfully
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            Your personalized preparation report is ready.
          </p>
        </div>
      </div>

      {/* Profile overview */}
      <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1">
            <p className="text-sm text-blue-400">
              Profile overview
            </p>

            <p className="mt-5 text-sm text-slate-400">
              Target role
            </p>

            <h2 className="mt-1 text-2xl font-semibold text-white">
              {result.target_role}
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {result.summary}
            </p>
          </div>

          {/* Circular match score */}
          <div className="flex shrink-0 flex-col items-center">
            <div className="relative h-36 w-36">
              <svg
                viewBox="0 0 100 100"
                className="h-full w-full -rotate-90"
                aria-hidden="true"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="44"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="7"
                  className="text-slate-800"
                />

                <circle
                  cx="50"
                  cy="50"
                  r="44"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={scoreOffset}
                  className="text-blue-500"
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-blue-400">
                  {score}%
                </span>

                <span className="mt-1 text-xs text-slate-400">
                  Match score
                </span>
              </div>
            </div>

            <p className="mt-3 text-xs text-slate-500">
              AI-estimated alignment
            </p>
          </div>
        </div>
      </section>

      {/* Skill analysis */}
      <div className="grid gap-6 lg:grid-cols-2">
        <SkillCard
          title="Matching Skills"
          description="Skills identified in your resume that align with the job requirements."
          skills={result.matching_skills}
          icon={CheckCircle2}
          variant="success"
        />

        <SkillCard
          title="Missing Skills"
          description="Required or preferred skills not clearly identified in your resume."
          skills={result.missing_skills}
          icon={AlertCircle}
          variant="warning"
        />
      </div>

      {/* ATS keywords */}
      <SkillCard
        title="Missing ATS Keywords"
        description="Relevant keywords to consider adding if they accurately reflect your experience."
        skills={result.missing_ats_keywords}
        icon={ScanText}
        variant="purple"
      />

      {/* Preparation plan */}
      <section className="space-y-5">
        <div>
          <div className="flex items-center gap-2">
            <ClipboardList
              size={22}
              className="text-blue-400"
            />

            <h2 className="text-xl font-semibold text-white">
              Personalized Preparation Plan
            </h2>
          </div>

          <p className="mt-2 text-sm text-slate-400">
            Focus your preparation based on your current
            skills and the requirements of your target role.
          </p>
        </div>

        <div className="grid items-start gap-5 xl:grid-cols-3">
          <PreparationCard
            title="Lock In"
            description="High-priority preparation"
            topics={result.preparation_plan.lock_in}
            icon={Target}
            variant="red"
          />

          <PreparationCard
            title="Revise"
            description="Strengthen existing knowledge"
            topics={result.preparation_plan.revise}
            icon={BookOpen}
            variant="amber"
          />

          <PreparationCard
            title="Glance"
            description="Build foundational awareness"
            topics={result.preparation_plan.glance}
            icon={Eye}
            variant="green"
          />
        </div>
      </section>

      {/* AI disclaimer */}
      <p className="text-xs leading-relaxed text-slate-500">
        This report is AI-generated and based on the provided
        resume and job description. The match score is an
        estimate, not an official ATS score or hiring decision.
      </p>

      {/* Developer debugging */}
      <details className="rounded-xl border border-slate-800 bg-slate-900 p-4">
        <summary className="cursor-pointer text-sm font-medium text-slate-400">
          View complete API response
        </summary>

        <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-950 p-4 text-xs text-slate-300">
          {JSON.stringify(result, null, 2)}
        </pre>
      </details>
    </div>
  );
}
