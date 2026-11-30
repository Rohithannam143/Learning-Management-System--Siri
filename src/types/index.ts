export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

export interface Course {
  id: string;
  title: string;
  category: string;
  instructor: string;
  description: string;
  lessons: number;
  duration: string;
  level: CourseLevel;
  progress?: number;
  accent: "violet" | "blue" | "mint" | "amber";
  icon: "code" | "database" | "chart" | "cloud";
}

export interface NavigationItem {
  label: string;
  path: string;
  group: "learning" | "account";
}