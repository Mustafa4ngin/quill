import { NavLink } from "react-router-dom";
import { FileText, FolderKanban, LayoutDashboard, Moon, Settings, Sun, Users } from "lucide-react";
import { useTheme } from "../theme";
import { useDesk } from "../store";
import { cn } from "../util";

const links = [
  { to: "/", label: "Desk", icon: LayoutDashboard, end: true },
  { to: "/clients", label: "Clients", icon: Users },
  { to: "/projects", label: "Projects", icon: FolderKanban },
  { to: "/invoices", label: "Invoices", icon: FileText },
  { to: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { theme, toggle } = useTheme();
  const profile = useDesk((s) => s.profile);

  return (
    <aside className="flex h-full flex-col border-r border-rule bg-paper-2 px-3 py-6">
      <div className="px-2">
        <p className="font-serif text-2xl leading-none">{profile.studio}</p>
        <p className="mt-1 text-xs text-hush">{profile.name}</p>
      </div>

      <nav className="mt-8 flex flex-1 flex-col gap-0.5">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm",
                isActive ? "bg-paper text-ink" : "text-hush hover:bg-paper/70 hover:text-ink",
              )
            }
          >
            <link.icon size={16} />
            {link.label}
          </NavLink>
        ))}
      </nav>

      <button
        type="button"
        onClick={toggle}
        className="mt-4 flex items-center gap-2 rounded-md px-2.5 py-2 text-sm text-hush hover:bg-paper/70 hover:text-ink"
      >
        {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        {theme === "dark" ? "Light" : "Dark"}
      </button>
    </aside>
  );
}
