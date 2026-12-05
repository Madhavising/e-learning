import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { baseUrl } from "../../api";

const capitalize = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : "");

const CourseCatalog = ({ showControls = false }) => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [sort, setSort] = useState("newest");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${baseUrl}/api/courses/public`);
        const json = await res.json();
        if (!res.ok) throw new Error(json.message || "Failed to load courses");
        setCourses(json.data);
      } catch (err) {
        setError(err.message || "Could not connect to server");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const categories = useMemo(
    () => [...new Set(courses.map((c) => c.category).filter(Boolean))].sort(),
    [courses]
  );

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = courses.filter((c) => {
      if (q && !`${c.title} ${c.description || ""}`.toLowerCase().includes(q)) return false;
      if (category !== "all" && c.category !== category) return false;
      if (difficulty !== "all" && c.difficulty !== difficulty) return false;
      return true;
    });

    const sorted = [...list];
    if (sort === "title") sorted.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "price-low") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-high") sorted.sort((a, b) => b.price - a.price);
    if (sort === "lessons") sorted.sort((a, b) => b.lessonCount - a.lessonCount);
    // "newest" keeps the server order (newest first)
    return sorted;
  }, [courses, search, category, difficulty, sort]);

  const filtersActive = search || category !== "all" || difficulty !== "all";

  const clearFilters = () => {
    setSearch("");
    setCategory("all");
    setDifficulty("all");
  };

  const selectClass =
    "px-3 py-2 rounded-lg bg-gray-900 border border-gray-700 focus:border-green-500 outline-none text-sm";

  if (loading) return <p className="text-center py-12 text-gray-400">Loading courses...</p>;
  if (error) return <p className="text-center py-12 text-red-300">{error}</p>;

  return (
    <div className="space-y-6">
      {showControls && (
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-green-500 outline-none"
          />

          <div className="flex flex-wrap items-center gap-3">
            <select className={selectClass} value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="all">All categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select className={selectClass} value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
              <option value="all">All levels</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>

            <select className={selectClass} value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="newest">Newest</option>
              <option value="title">Title A–Z</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
              <option value="lessons">Most lessons</option>
            </select>

            {filtersActive && (
              <button onClick={clearFilters} className="text-sm text-green-400 hover:underline">
                Clear filters
              </button>
            )}

            <span className="ml-auto text-sm text-gray-400">
              Showing {visible.length} of {courses.length}
            </span>
          </div>
        </div>
      )}

      {visible.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          {courses.length === 0 ? "No courses available yet." : "No courses match your search."}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((course) => (
            <div
              key={course._id}
              className="bg-gray-950 border border-gray-800 rounded-2xl overflow-hidden flex flex-col hover:border-green-600/60 transition"
            >
              {course.thumbnail ? (
                <img src={course.thumbnail} alt={course.title} className="w-full h-44 object-cover" />
              ) : (
                <div className="h-44 flex items-center justify-center p-4 text-center text-xl font-bold bg-gradient-to-br from-green-700 to-gray-900">
                  {course.title}
                </div>
              )}

              <div className="p-6 flex flex-col gap-3 flex-1">
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-2 py-1 rounded-full bg-green-500/15 text-green-400">
                    {capitalize(course.difficulty)}
                  </span>
                  {course.category && (
                    <span className="px-2 py-1 rounded-full bg-gray-800 text-gray-300">{course.category}</span>
                  )}
                </div>

                <h3 className="text-lg font-bold">{course.title}</h3>
                <p className="text-sm text-gray-400 line-clamp-3">{course.description}</p>

                <div className="text-sm text-gray-400 flex flex-wrap gap-4">
                  <span>{course.lessonCount} {course.lessonCount === 1 ? "lesson" : "lessons"}</span>
                  {course.duration && <span>{course.duration}</span>}
                </div>

                <div className="mt-auto pt-3 flex items-center justify-between">
                  <span className="font-bold">£{Number(course.price).toFixed(2)}</span>
                  <Link
                    to={`/courses/${course.slug}`}
                    className="px-4 py-2 rounded-lg bg-green-500 hover:bg-green-600 text-sm font-semibold"
                  >
                    View Course
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseCatalog;