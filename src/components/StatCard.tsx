import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string;
  detail: string;
  icon: LucideIcon;
  tone: "violet" | "blue" | "mint" | "amber";
}

export default function StatCard({
  label,
  value,
  detail,
  icon: Icon,
  tone,
}: StatCardProps) {
  return (
    <article className="stat-card glass-panel">
      <span className={`stat-icon tone-${tone}`}>
        <Icon size={20} strokeWidth={2} />
      </span>
      <div className="stat-content">
        <strong className="stat-value">{value}</strong>
        <span className="stat-label">{label}</span>
        <small>{detail}</small>
      </div>
    </article>
  );
}