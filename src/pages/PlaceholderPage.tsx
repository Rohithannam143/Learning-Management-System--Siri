import { Construction } from "lucide-react";
import { useLocation } from "react-router-dom";

const pageNames: Record<string, string> = {
  "/calendar": "Learning calendar",
  "/progress": "Learning progress",
  "/profile": "My profile",
  "/settings": "Account settings",
  "/help": "Help and support",
};

export default function PlaceholderPage() {
  const location = useLocation();
  const title = pageNames[location.pathname] ?? "Page not found";

  return (
    <section className="placeholder-page glass-panel">
      <span className="placeholder-icon"><Construction size={25} /></span>
      <p className="eyebrow">PLANNED LMS MODULE</p>
      <h1>{title}</h1>
      <p>This section is part of the project roadmap and will be implemented in its development phase.</p>
    </section>
  );
}