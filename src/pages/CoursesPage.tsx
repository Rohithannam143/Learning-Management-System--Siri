import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import CourseCard from "../components/CourseCard";
import { categories, courses } from "../data/courses";

export default function CoursesPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All courses");

  const visibleCourses = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return courses.filter((course) => {
      const matchesCategory = category === "All courses" || course.category === category;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        course.title.toLowerCase().includes(normalizedQuery) ||
        course.instructor.toLowerCase().includes(normalizedQuery) ||
        course.category.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <div className="catalogue-page">
      <div className="page-heading">
        <div><p className="eyebrow">EXPLORE AND GROW</p><h1>Course catalogue</h1><p>Find a course that moves you closer to your goals.</p></div>
        <span className="catalogue-count">{courses.length} courses available</span>
      </div>

      <section className="catalogue-toolbar glass-panel" aria-label="Course filters">
        <label className="catalogue-search">
          <Search size={18} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by course, topic or instructor" aria-label="Search courses" />
        </label>
        <div className="filter-label"><SlidersHorizontal size={16} /> Category</div>
        <div className="category-filters">
          {categories.map((item) => (
            <button key={item} type="button" className={`filter-chip ${category === item ? "selected" : ""}`} onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>
          ))}
        </div>
      </section>

      <div className="catalogue-results"><strong>{visibleCourses.length} results</strong><span>Showing available learning paths</span></div>
      {visibleCourses.length > 0 ? (
        <div className="catalogue-grid">
          {visibleCourses.map((course) => <CourseCard key={course.id} course={course} enrolled={typeof course.progress === "number"} />)}
        </div>
      ) : (
        <div className="empty-state glass-panel"><Search size={26} /><h2>No courses found</h2><p>Try a different keyword or select another category.</p><button className="button-secondary" type="button" onClick={() => { setQuery(""); setCategory("All courses"); }}>Clear filters</button></div>
      )}
    </div>
  );
}