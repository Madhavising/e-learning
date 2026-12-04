import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { baseUrl } from "../../api";

const CourseCatalog = ({ scrollRef }) => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  return (
    <section ref={scrollRef} className="bg-black py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-wide">
            Our Courses
          </h2>
          <div className="w-24 h-1 bg-green-500 mx-auto mt-4" />
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Industry-certified training designed to meet security, safety and
            compliance standards.
          </p>
        </div>

        {loading && <p className="text-center text-gray-400">Loading courses...</p>}
        {error && <p className="text-center text-red-400">{error}</p>}
        {!loading && !error && courses.length === 0 && (
          <p className="text-center text-gray-500">No courses available yet.</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div
              key={course._id}
              className="bg-gray-950 border border-gray-800 rounded-2xl overflow-hidden hover:border-green-500 hover:-translate-y-1 transition-all duration-300"
            >
              {course.thumbnail ? (
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-48 object-cover"
                />
              ) : (
                <div className="h-48 flex items-center justify-center p-6 text-center text-2xl font-bold bg-gradient-to-br from-green-700 to-gray-900">
                  {course.title}
                </div>
              )}

              <div className="p-6 space-y-3">
                <h3 className="text-lg font-bold uppercase">{course.title}</h3>
                <p className="text-sm text-gray-400 line-clamp-3">{course.description}</p>

                <div className="flex justify-between text-sm text-gray-300">
                  <span>{course.duration || "—"}</span>
                  <span className="font-semibold text-green-400">
                    £{Number(course.price).toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-gray-800">
                  <Link
                    to={`/courses/${course.slug}`}
                    className="text-green-400 font-semibold uppercase text-sm hover:underline"
                  >
                    Details →
                  </Link>
                  <Link
                    to={`/courses/${course.slug}`}
                    className="px-4 py-2 rounded-lg bg-green-500 hover:bg-green-600 text-white font-semibold text-sm"
                  >
                    Enroll now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CourseCatalog;