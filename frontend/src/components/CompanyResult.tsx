
import {
  Building2,
  BookOpen,
  GraduationCap,
  Globe,
  ExternalLink,
  AlertTriangle,
  ListChecks,
  ShieldCheck,
} from "lucide-react";

import type {
  CompanyIntelligenceResponse,
} from "../types/company";

interface CompanyResultProps {
  result: CompanyIntelligenceResponse;
}

const evidenceLabels = {
  CURRENT_OFFICIAL: "Current official evidence",
  HISTORICAL_OFFICIAL: "Historical official evidence",
  THIRD_PARTY: "Third-party evidence",
  ROLE_BASED_INFERENCE: "Role-based inference",
};

function safeUrl(value: string): string | undefined {
  try {
    const url = new URL(value);

    return ["https:", "http:"].includes(url.protocol)
      ? url.href
      : undefined;
  } catch {
    return undefined;
  }
}

export default function CompanyResult({
  result,
}: CompanyResultProps) {
  const isVerified =
    result.verification_status === "VERIFIED";

  const officialCount = result.sources.filter(
    (source) => source.source_type === "OFFICIAL"
  ).length;

  return (
    <div className="space-y-6">

      {/* Company overview */}
      <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-blue-500/10 p-4">
              <Building2 className="h-8 w-8 text-blue-400" />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white">
                {result.company_name}
              </h2>

              <p className="mt-1 text-slate-400">
                {result.target_role}
              </p>
            </div>
          </div>

          <span
            className={`flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${
              isVerified
                ? "bg-emerald-500/10 text-emerald-400"
                : "bg-amber-500/10 text-amber-400"
            }`}
          >
            <ShieldCheck size={14} />
            {result.verification_status.replaceAll("_", " ")}
          </span>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {[
            result.hiring_type.replaceAll("_", " "),
            `${result.graduation_year} Batch`,
            `${result.sources.length} Sources`,
          ].map((item) => (
            <span
              key={item}
              className="rounded-md bg-slate-800 px-3 py-1.5 text-xs text-slate-300"
            >
              {item}
            </span>
          ))}
        </div>

        <p className="mt-5 text-sm leading-relaxed text-slate-300">
          {result.overview}
        </p>
      </section>

      {/* Research reliability */}
      {!isVerified && (
        <section className="flex items-start gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />

          <div>
            <h3 className="font-medium text-amber-400">
              Research verification notice
            </h3>

            <p className="mt-1 text-sm leading-relaxed text-slate-400">
              Some recruitment information is not independently
              verified. Use this report as a preparation guide,
              not as an official recruitment announcement.
              Confirm requirements with your placement cell
              or the company.
            </p>
          </div>
        </section>
      )}

      {/* Recruitment rounds */}
      <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div className="mb-6 flex items-center gap-3">
          <ListChecks className="text-blue-400" />

          <h3 className="text-lg font-semibold text-white">
            Expected Recruitment Rounds
          </h3>
        </div>

        {result.recruitment_rounds.length === 0 && (
          <p className="text-sm text-slate-400">
            No recruitment rounds were identified.
          </p>
        )}

        <div className="space-y-4">
          {result.recruitment_rounds.map((round, index) => (
            <div
              key={`${round.round_name}-${index}`}
              className="rounded-xl border border-slate-800 bg-slate-950/50 p-5"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 font-semibold text-blue-400">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-semibold text-white">
                      {round.round_name}
                    </h4>

                    <span
                      className={`rounded-full px-2.5 py-1 text-xs ${
                        round.status === "CONFIRMED"
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-amber-500/10 text-amber-400"
                      }`}
                    >
                      {round.status}
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-slate-500">
                    {evidenceLabels[round.evidence_basis]}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {round.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {round.topics.map((topic, topicIndex) => (
                      <span
                        key={`${topic}-${topicIndex}`}
                        className="rounded-md border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs text-slate-300"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>

                  {round.source_urls.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-3">
                      {round.source_urls.map((url, sourceIndex) => {
                        const href = safeUrl(url);

                        return href ? (
                          <a
                            key={`${url}-${sourceIndex}`}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300"
                          >
                            Source {sourceIndex + 1}
                            <ExternalLink size={12} />
                          </a>
                        ) : null;
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Preparation and eligibility */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <div className="mb-5 flex items-center gap-3">
            <BookOpen className="text-blue-400" />

            <h3 className="text-lg font-semibold text-white">
              Preparation Topics
            </h3>
          </div>

          {result.preparation_topics.length > 0 ? (
            <ul className="space-y-3">
              {result.preparation_topics.map((topic, index) => (
                <li
                  key={`${topic}-${index}`}
                  className="flex items-start gap-3 text-sm text-slate-300"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                  {topic}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-400">
              No preparation topics available.
            </p>
          )}
        </section>

        <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <div className="mb-5 flex items-center gap-3">
            <GraduationCap className="text-violet-400" />

            <h3 className="text-lg font-semibold text-white">
              Eligibility Criteria
            </h3>
          </div>

          {result.eligibility_criteria.length > 0 ? (
            <ul className="space-y-3">
              {result.eligibility_criteria.map((criterion, index) => (
                <li
                  key={`${criterion}-${index}`}
                  className="flex items-start gap-3 text-sm text-slate-300"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                  {criterion}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-400">
              Applicable eligibility criteria could not be established.
            </p>
          )}

          <p className="mt-5 text-xs leading-relaxed text-slate-500">
            Always verify eligibility against the official
            recruitment notification.
          </p>
        </section>
      </div>

      {/* Research sources */}
      <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div className="flex items-center gap-3">
          <Globe className="text-emerald-400" />

          <h3 className="text-lg font-semibold text-white">
            Research Sources
          </h3>
        </div>

        <p className="mb-2 mt-2 text-sm text-slate-400">
          {officialCount} official domain sources ·{" "}
          {result.sources.length - officialCount} third-party sources
        </p>

        <p className="mb-5 text-xs text-slate-500">
          Official domain ownership does not guarantee relevance
          to the requested hiring drive.
        </p>

        {result.sources.length === 0 && (
          <p className="text-sm text-slate-400">
            No supporting web sources available.
          </p>
        )}

        <div className="space-y-3">
          {result.sources.map((source, index) => {
            const href = safeUrl(source.url);

            return (
              <div
                key={`${source.url}-${index}`}
                className="rounded-lg border border-slate-800 bg-slate-950/50 p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-w-0 items-start gap-2 text-sm font-medium text-blue-400 hover:text-blue-300"
                    >
                      <span className="break-words">
                        {source.title || source.url}
                      </span>

                      <ExternalLink
                        size={14}
                        className="mt-0.5 shrink-0"
                      />
                    </a>
                  ) : (
                    <span className="text-sm text-slate-300">
                      {source.title || "Unavailable source"}
                    </span>
                  )}

                  <span
                    className={`rounded-full px-2.5 py-1 text-xs ${
                      source.source_type === "OFFICIAL"
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-slate-800 text-slate-400"
                    }`}
                  >
                    {source.source_type === "OFFICIAL"
                      ? "Official domain"
                      : "Third-party"}
                  </span>
                </div>

                <p className="mt-2 text-xs text-slate-500">
                  Batch: {source.applicable_batch || "Not specified"}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Research limitations */}
      {result.limitations.length > 0 && (
        <section className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-6">
          <div className="mb-4 flex items-center gap-3">
            <AlertTriangle className="text-amber-400" />

            <h3 className="text-lg font-semibold text-amber-400">
              Research Limitations
            </h3>
          </div>

          <ul className="space-y-3">
            {result.limitations.map((limitation, index) => (
              <li
                key={`${limitation}-${index}`}
                className="flex items-start gap-3 text-sm leading-relaxed text-slate-400"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                {limitation}
              </li>
            ))}
          </ul>
        </section>
      )}

      <details className="rounded-xl border border-slate-800 bg-slate-900 p-4">
        <summary className="cursor-pointer text-sm text-slate-400">
          View raw research response
        </summary>

        <pre className="mt-4 max-h-96 overflow-auto whitespace-pre-wrap break-all text-xs text-slate-400">
          {JSON.stringify(result, null, 2)}
        </pre>
      </details>
    </div>
  );
}
