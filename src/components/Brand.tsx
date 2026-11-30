import { GraduationCap } from "lucide-react";

interface BrandProps {
  compact?: boolean;
}

export default function Brand({ compact = false }: BrandProps) {
  return (
    <div className="brand-lockup">
      <span className="brand-mark" aria-hidden="true">
        <GraduationCap size={24} strokeWidth={2.2} />
      </span>
      {!compact && (
        <span className="brand-copy">
          <strong>EduSphere</strong>
          <small>Learning Management System</small>
        </span>
      )}
    </div>
  );
}