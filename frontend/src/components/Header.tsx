
import { useLocation } from "react-router-dom";

const pageDetails: Record<
  string,
  { title: string; description: string }
> = {
  "/": {
    title: "Overview",
    description: "Your personalized placement preparation workspace.",
  },
  "/analysis": {
    title: "Resume Analysis",
    description: "Understand your fit for your target role.",
  },
  "/company": {
    title: "Company Intelligence",
    description: "Explore company-specific hiring insights.",
  },
  "/interview": {
    title: "AI Interview",
    description: "Practice interviews tailored to your profile.",
  },
};

export default function Header() {
  const { pathname } = useLocation();

  const page = pageDetails[pathname] ?? {
    title: "PrepPilot",
    description: "Prepare smarter for your next opportunity.",
  };

  return (
    <header
      className="flex min-h-20 items-center justify-between
        gap-4 border-b border-slate-800
        bg-[#0F172A] px-6 py-4"
    >
      <div>
        <h2 className="text-xl font-semibold text-white">
          {page.title}
        </h2>

        <p className="mt-1 text-sm text-slate-400">
          {page.description}
        </p>
      </div>

      <div
        className="hidden items-center gap-2 rounded-lg
          border border-slate-700 bg-slate-800/50
          px-3 py-2 sm:flex"
      >
        <span className="text-xs font-medium text-slate-300">
          Personal Workspace
        </span>
      </div>
    </header>
  );
}
