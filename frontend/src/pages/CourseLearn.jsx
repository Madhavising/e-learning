import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { CheckCircle2, Circle, ChevronLeft, ChevronRight, Download, FileText } from "lucide-react";
import { baseUrl, authHeaders } from "../api";

const CourseLearn = () => {
  const { id } = useParams();

  const [data, setData] = useState(null);
  const [completed, setCompleted] = useState(new Set());
  const [currentId, setCurrentId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${baseUrl}/api/courses/${id}/learn`, { headers: authHeaders() });
        const json = await res.json();
        if (!res.ok) throw new Error(json.message || "Could not open this course");

        const done = new Set(json.data.completedLessonIds);
        setData(json.data);
        setCompleted(done);
        // Open the first lesson that isn't complete yet
        const start = json.data.lessons.find((l) => !done.has(l._id)) || json.data.lessons[0];
        setCurrentId(start?._id || null);
      } catch (err) {
        setError(err.message || "Could not connect to server");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const lessons = useMemo(() => data?.lessons || [], [data]);

  const currentIndex = lessons.findIndex((l) => l._id === currentId);
  const current = lessons[currentIndex] || lessons[0];
  const percent = lessons.length ? Math.round((completed.size / lessons.length) * 100) : 0;

  const goTo = (index) => {
    if (index >= 0 && index < lessons.length) setCurrentId(lessons[index]._id);
  };

  const toggleComplete = async () => {
    if (!current || saving) return;
    const wasDone = completed.has(current._id);

    setSaving(true);
    try {
      const res = await fetch(`${baseUrl}/api/lessons/${current._id}/complete`, {
        method: wasDone ? "DELETE" : "POST",
        headers: authHeaders(),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Could not update progress");

      const newSet = new Set(json.data.completedLessonIds);
      setCompleted(newSet);

      if (wasDone) {
        toast.info("Marked as not completed");
      } else if (newSet.size === lessons.length) {
        toast.success("🎉 All lessons complete!");
      } else {
        toast.success("Lesson completed");
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-center py-24 text-gray-400">Loading course...</p>;

  if (error || !data) {
    return (
      <div className="max-w-xl mx-auto mt-20 px-6 py-8 rounded-2xl bg-gray-950 border border-gray-800 text-center space-y-4">
        <p className="text-red-300">{error || "Course not found"}</p>
        <Link to="/dashboard/courses" className="text-green-400 hover:underline">
          Back to My Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      {/* Header and progress */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link to="/dashboard/courses" className="text-sm text-green-400 hover:underline">
            ← My Courses
          </Link>
          <h1 className="text-2xl md:text-3xl font-bold mt-1">{data.course.title}</h1>
        </div>

        <div className="w-full md:w-72">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-400">
              {completed.size}/{lessons.length} lessons completed
            </span>
            <span className="font-semibold text-green-400">{percent}%</span>
          </div>
          <div className="h-2.5 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-green-500 rounded-full transition-all duration-500"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>

      {lessons.length === 0 ? (
        <div className="bg-gray-950 border border-gray-800 rounded-2xl p-10 text-center text-gray-400">
          This course doesn't have any lessons yet.
        </div>
      ) : (
        <div className="grid lg:grid-cols-[320px_1fr] gap-6 items-start">
          {/* Sidebar: lesson list */}
          <aside className="bg-gray-950 border border-gray-800 rounded-2xl p-4 lg:sticky lg:top-24 max-h-[80vh] overflow-y-auto">
            <ul className="space-y-1">
              {lessons.map((l, i) => {
                const isActive = l._id === current?._id;
                const isDone = completed.has(l._id);
                return (
                  <li key={l._id}>
                    <button
                      onClick={() => setCurrentId(l._id)}
                      className={`w-full flex items-center gap-3 text-left px-3 py-2 rounded-lg text-sm transition ${
                        isActive ? "bg-green-500/15 text-white" : "hover:bg-gray-800 text-gray-300"
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 size={18} className="text-green-400 shrink-0" />
                      ) : (
                        <Circle size={18} className="text-gray-600 shrink-0" />
                      )}
                      <span className="text-gray-500 shrink-0">{i + 1}.</span>
                      <span className="truncate">{l.title}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* Main lesson content */}
          <main className="bg-gray-950 border border-gray-800 rounded-2xl p-6 md:p-8 space-y-8 min-w-0">
            <div>
              <p className="text-sm text-gray-500">
                Lesson {currentIndex + 1} of {lessons.length}
              </p>
              <h2 className="text-2xl font-bold mt-1">{current.title}</h2>
            </div>

            {current.topics?.length > 0 && (
              <div className="space-y-5">
                {current.topics.map((t) => (
                  <div key={t._id} className="border-l-2 border-green-500 pl-4">
                    <h3 className="font-semibold">{t.title}</h3>
                    {t.description && (
                      <p className="text-gray-400 mt-1 whitespace-pre-line leading-relaxed">
                        {t.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}

            <div className="space-y-3">
              <h3 className="font-semibold flex items-center gap-2">
                <FileText size={18} /> Lesson PDF
              </h3>

              {current.pdfUrl ? (
                <>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`${baseUrl}${current.pdfUrl}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 rounded-lg border border-gray-600 hover:bg-gray-800 text-sm"
                    >
                      Open in new tab
                    </a>
                    <a
                      href={`${baseUrl}${current.pdfUrl}`}
                      download
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-sm"
                    >
                      <Download size={16} /> Download
                    </a>
                  </div>
                  <iframe
                    src={`${baseUrl}${current.pdfUrl}`}
                    title={current.pdfName || current.title}
                    className="w-full h-[70vh] rounded-xl bg-white"
                  />
                </>
              ) : (
                <p className="text-gray-500 text-sm">No PDF for this lesson.</p>
              )}
            </div>

            {/* Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-gray-800">
              <button
                onClick={() => goTo(currentIndex - 1)}
                disabled={currentIndex <= 0}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-600 hover:bg-gray-800 disabled:opacity-30"
              >
                <ChevronLeft size={18} /> Previous
              </button>

              <button
                onClick={toggleComplete}
                disabled={saving}
                className={`px-6 py-2 rounded-lg font-semibold disabled:opacity-60 ${
                  completed.has(current._id)
                    ? "bg-gray-700 hover:bg-gray-600"
                    : "bg-green-500 hover:bg-green-600"
                }`}
              >
                {completed.has(current._id) ? "Completed ✓ (undo)" : "Mark complete"}
              </button>

              <button
                onClick={() => goTo(currentIndex + 1)}
                disabled={currentIndex >= lessons.length - 1}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-600 hover:bg-gray-800 disabled:opacity-30"
              >
                Next <ChevronRight size={18} />
              </button>
            </div>
          </main>
        </div>
      )}
    </div>
  );
};

export default CourseLearn;