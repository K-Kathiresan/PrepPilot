
import {
  FileSearch,
  Building2,
  MessagesSquare,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    title: "Resume Analysis",
    description:
      "Compare your resume with a job description, identify skill gaps and generate a personalized preparation plan.",
    icon: FileSearch,
    path: "/analysis",
    action: "Analyze Resume",
    color: "text-blue-400",
    background: "bg-blue-500/10",
  },
  {
    title: "Company Intelligence",
    description:
      "Discover company-specific hiring rounds, interview patterns and important preparation topics.",
    icon: Building2,
    path: "/company",
    action: "Explore Company",
    color: "text-violet-400",
    background: "bg-violet-500/10",
  },
  {
    title: "AI Interview",
    description:
      "Practice adaptive interview questions based on your resume and target job description.",
    icon: MessagesSquare,
    path: "/interview",
    action: "Start Interview",
    color: "text-emerald-400",
    background: "bg-emerald-500/10",
  },
];

export default function Dashboard() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Welcome section */}
      <section
        className="rounded-2xl border border-slate-800
          bg-gradient-to-br from-slate-900
          via-slate-900 to-blue-950/40 p-8"
      >
        <p className="mb-3 text-sm font-medium text-blue-400">
          Your placement copilot
        </p>

        <h1 className="text-3xl font-semibold tracking-tight
          text-white sm:text-4xl">
          Prepare with purpose.
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed
          text-slate-400 sm:text-base">
          Understand where you stand, discover what to
          improve, and prepare confidently for your next
          career opportunity.
        </p>

        <Link
          to="/analysis"
          className="mt-6 inline-flex items-center gap-2
            rounded-lg bg-blue-600 px-5 py-3 text-sm
            font-medium text-white transition-colors
            hover:bg-blue-500"
        >
          Get Started
          <ArrowRight size={17} />
        </Link>
      </section>

      {/* Core features */}
      <section>
        <h2 className="mb-2 text-xl font-semibold text-white">
          Preparation tools
        </h2>

        <p className="mb-6 text-sm text-slate-400">
          Everything you need to prepare for your target role.
        </p>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <Link
                key={feature.path}
                to={feature.path}
                className="group flex flex-col rounded-xl
                  border border-slate-800 bg-slate-900 p-6
                  transition-all hover:border-slate-600
                  hover:bg-slate-800/70"
              >
                <div
                  className={`mb-5 flex h-12 w-12
                    items-center justify-center rounded-xl
                    ${feature.background} ${feature.color}`}
                >
                  <Icon size={24} />
                </div>

                <h3 className="text-lg font-semibold text-white">
                  {feature.title}
                </h3>

                <p className="mb-6 mt-3 flex-1 text-sm
                  leading-relaxed text-slate-400">
                  {feature.description}
                </p>

                <div className="flex items-center gap-2
                  text-sm font-medium text-blue-400">
                  {feature.action}
                  <ArrowRight
                    size={16}
                    className="transition-transform
                      group-hover:translate-x-1"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
