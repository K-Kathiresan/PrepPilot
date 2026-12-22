
import {
  Compass,
  LayoutDashboard,
  FileSearch,
  Building2,
  MessagesSquare,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { NavLink } from "react-router-dom";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const navigation = [
  {
    name: "Overview",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Resume Analysis",
    path: "/analysis",
    icon: FileSearch,
  },
  {
    name: "Company Intelligence",
    path: "/company",
    icon: Building2,
  },
  {
    name: "AI Interview",
    path: "/interview",
    icon: MessagesSquare,
  },
];

export default function Sidebar({
  collapsed,
  onToggle,
}: SidebarProps) {
  return (
    <aside
      className={`flex h-screen shrink-0 flex-col
        border-r border-slate-800 bg-[#0F172A]
        transition-all duration-300
        ${collapsed ? "w-20" : "w-64"}`}
    >
      {/* Brand */}
      <div className="flex h-20 items-center gap-3 px-5">
        <div className="flex h-10 w-10 shrink-0
          items-center justify-center rounded-xl
          bg-blue-600 text-white">
          <Compass size={24} />
        </div>

        {!collapsed && (
          <div>
            <h1 className="text-xl font-semibold
              tracking-tight text-white">
              PrepPilot
            </h1>
            <p className="text-xs text-slate-400">
              Your placement copilot
            </p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 px-3 py-6">
        {!collapsed && (
          <p className="mb-4 px-3 text-xs font-medium
            uppercase tracking-wider text-slate-500">
            Workspace
          </p>
        )}

        {navigation.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            title={collapsed ? name : undefined}
            aria-label={name}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg
              px-3 py-3 text-sm font-medium
              transition-colors
              ${collapsed ? "justify-center" : ""}
              ${
                isActive
                  ? "bg-blue-600/15 text-blue-400"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <Icon size={20} className="shrink-0" />

            {!collapsed && <span>{name}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Sidebar footer */}
      <div className="border-t border-slate-800 p-3">
        {!collapsed && (
          <div className="mb-4 px-3">
            <p className="text-xs font-medium text-slate-400">
              PrepPilot
            </p>
            <p className="mt-1 text-xs text-slate-500">
              MVP · v0.1.0
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={onToggle}
          aria-label={
            collapsed ? "Expand sidebar" : "Collapse sidebar"
          }
          aria-expanded={!collapsed}
          className="flex w-full items-center
            justify-center gap-3 rounded-lg p-3
            text-slate-400 transition-colors
            hover:bg-slate-800 hover:text-white"
        >
          {collapsed ? (
            <PanelLeftOpen size={20} />
          ) : (
            <>
              <PanelLeftClose size={20} />
              <span className="text-sm">Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}