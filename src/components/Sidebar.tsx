import {
  BookOpen,
  CalendarDays,
  ChartNoAxesCombined,
  CircleHelp,
  LayoutDashboard,
  LibraryBig,
  LogOut,
  Settings,
  UserRound,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import Brand from "./Brand";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const learningLinks = [
  { label: "Overview", to: "/dashboard", icon: LayoutDashboard },
  { label: "My courses", to: "/courses", icon: BookOpen },
  { label: "Course catalogue", to: "/catalogue", icon: LibraryBig },
  { label: "Learning calendar", to: "/calendar", icon: CalendarDays },
  { label: "My progress", to: "/progress", icon: ChartNoAxesCombined },
];

const accountLinks = [
  { label: "My profile", to: "/profile", icon: UserRound },
  { label: "Settings", to: "/settings", icon: Settings },
  { label: "Help & support", to: "/help", icon: CircleHelp },
];

export default function Sidebar({ open, onClose }: SidebarProps) {
  return (
    <>
      <button
        className={`sidebar-scrim ${open ? "is-visible" : ""}`}
        aria-label="Close navigation"
        onClick={onClose}
      />
      <aside className={`app-sidebar ${open ? "is-open" : ""}`}>
        <div className="sidebar-brand">
          <Brand />
        </div>

        <div className="sidebar-section">
          <p className="sidebar-label">LEARNING</p>
          <nav className="sidebar-nav" aria-label="Learning navigation">
            {learningLinks.map(({ label, to, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={onClose}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={18} />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-label">ACCOUNT</p>
          <nav className="sidebar-nav" aria-label="Account navigation">
            {accountLinks.map(({ label, to, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={onClose}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={18} />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="sidebar-bottom">
          <div className="help-card">
            <span className="help-card-icon"><CircleHelp size={18} /></span>
            <strong>Need a hand?</strong>
            <p>Visit our help centre for learning support.</p>
            <a href="mailto:support@edusphere.example">Contact support</a>
          </div>
          <button className="sidebar-link logout-button" type="button" disabled>
            <LogOut size={18} />
            <span>Sign out</span>
          </button>
          <p className="sidebar-version">EduSphere LMS · v0.1.0</p>
        </div>
      </aside>
    </>
  );
}