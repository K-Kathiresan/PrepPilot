import { useState } from "react";
import type { FormEvent } from "react";
import { usePreparation } from "../context/usePreparation";

import axios from "axios";

import {
  Building2,
  Search,
  Loader2,
  AlertCircle,
  Globe,
  BookOpen,
  ShieldCheck,
} from "lucide-react";

import { researchCompany } from "../services/companyService";

import CompanyResult from "../components/CompanyResult";

import type { HiringType } from "../types/company";

const inputClass =
  "w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 disabled:opacity-50";

export default function CompanyIntel() {
  const { companyResult: result, setCompanyResult: setResult } =
    usePreparation();

  const [companyName, setCompanyName] = useState(result?.company_name ?? "");

  const [targetRole, setTargetRole] = useState(result?.target_role ?? "");

  const [hiringType, setHiringType] = useState<HiringType>(
    result?.hiring_type === "OFF_CAMPUS" ? "OFF_CAMPUS" : "ON_CAMPUS",
  );

  const [graduationYear, setGraduationYear] = useState(
    String(result?.graduation_year ?? new Date().getFullYear() + 1),
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function resetResult() {
    setResult(null);
    setError("");
  }

  async function handleResearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading) return;

    setError("");
    setResult(null);

    if (!companyName.trim() || !targetRole.trim()) {
      setError("Please enter the company name and target role.");
      return;
    }

    const year = Number(graduationYear);

    if (!Number.isInteger(year) || year < 2000 || year > 2100) {
      setError("Please enter a valid graduation year.");
      return;
    }

    try {
      setLoading(true);

      const response = await researchCompany({
        company_name: companyName.trim(),
        target_role: targetRole.trim(),
        hiring_type: hiringType,
        graduation_year: year,
      });

      setResult(response);
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const detail = err.response?.data?.detail;

        if (err.code === "ECONNABORTED") {
          setError(
            "Research is taking longer than expected. Please try again later.",
          );
        } else if (typeof detail === "string") {
          setError(detail);
        } else if (!err.response) {
          setError(
            "Unable to connect to the backend. Please check whether the server is running.",
          );
        } else {
          setError("Unable to complete company research. Please try again.");
        }
      } else {
        setError("An unexpected error occurred.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto max-w-7xl space-y-6">
      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold text-white">Company Intelligence</h1>

        <p className="mt-2 text-sm text-slate-400">
          Research your target company and prepare for its potential recruitment
          process.
        </p>
      </div>

      {/* Research form */}
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-lg bg-blue-500/10 p-3">
            <Building2 className="text-blue-400" size={24} />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white">
              Explore Your Target Company
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Enter your placement details to generate a research report.
            </p>
          </div>
        </div>

        <form onSubmit={handleResearch} className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            {/* Company name */}
            <div>
              <label
                htmlFor="company-name"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Company Name
              </label>

              <input
                id="company-name"
                type="text"
                placeholder="e.g. Capgemini, Cognizant, TCS"
                value={companyName}
                disabled={loading}
                onChange={(event) => {
                  setCompanyName(event.target.value);
                  resetResult();
                }}
                className={inputClass}
                required
              />
            </div>

            {/* Target role */}
            <div>
              <label
                htmlFor="target-role"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Target Role
              </label>

              <input
                id="target-role"
                type="text"
                placeholder="e.g. Software Engineer"
                value={targetRole}
                disabled={loading}
                onChange={(event) => {
                  setTargetRole(event.target.value);
                  resetResult();
                }}
                className={inputClass}
                required
              />
            </div>

            {/* Hiring type */}
            <div>
              <label
                htmlFor="hiring-type"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Hiring Type
              </label>

              <select
                id="hiring-type"
                value={hiringType}
                disabled={loading}
                onChange={(event) => {
                  setHiringType(event.target.value as HiringType);
                  resetResult();
                }}
                className={inputClass}
              >
                <option value="ON_CAMPUS">On-campus</option>
                <option value="OFF_CAMPUS">Off-campus</option>
              </select>
            </div>

            {/* Graduation year */}
            <div>
              <label
                htmlFor="graduation-year"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Graduation Year
              </label>

              <input
                id="graduation-year"
                type="number"
                min={2000}
                max={2100}
                step={1}
                value={graduationYear}
                disabled={loading}
                onChange={(event) => {
                  setGraduationYear(event.target.value);
                  resetResult();
                }}
                className={inputClass}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Researching Company...
              </>
            ) : (
              <>
                <Search size={18} />
                Research Company
              </>
            )}
          </button>
        </form>
      </div>

      {/* Error state */}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-4"
        >
          <AlertCircle className="h-5 w-5 shrink-0 text-red-400" />

          <p className="text-sm text-red-400">{error}</p>
        </div>
      )}

      {/* Loading state */}
      {loading && (
        <div
          role="status"
          className="rounded-xl border border-slate-800 bg-slate-900 px-6 py-12 text-center"
        >
          <Loader2 className="mx-auto h-10 w-10 animate-spin text-blue-400" />

          <h3 className="mt-5 font-semibold text-white">
            Preparing your company intelligence report
          </h3>

          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-400">
            PrepPilot is retrieving available recruitment information and
            generating a personalized preparation roadmap. Cached research may
            be available sooner.
          </p>

          <p className="mt-4 text-xs text-slate-500">
            Fresh research may take a few minutes.
          </p>
        </div>
      )}

      {/* Initial empty state */}
      {!loading && !result && !error && (
        <div className="rounded-xl border border-dashed border-slate-800 bg-slate-900/40 p-8">
          <div className="text-center">
            <Globe className="mx-auto h-10 w-10 text-slate-600" />

            <h3 className="mt-4 font-semibold text-white">
              Know what to prepare before your placement
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Research a company to unlock relevant preparation insights.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: Building2,
                title: "Recruitment Rounds",
                description:
                  "Explore potential assessments and interview stages.",
              },
              {
                icon: BookOpen,
                title: "Preparation Topics",
                description: "Identify relevant technical and aptitude topics.",
              },
              {
                icon: ShieldCheck,
                title: "Evidence Transparency",
                description:
                  "Understand research sources and their limitations.",
              },
            ].map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-lg border border-slate-800 bg-slate-900 p-5"
              >
                <Icon className="mb-3 text-blue-400" size={22} />

                <h4 className="text-sm font-semibold text-white">{title}</h4>

                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Research result */}
      {result && !loading && <CompanyResult result={result} />}
    </section>
  );
}
