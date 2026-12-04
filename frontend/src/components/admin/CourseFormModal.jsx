import { useState } from "react";
import { baseUrl, authHeaders } from "../../api";

const inputClass =
  "w-full px-3 py-2 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-green-500";

const CourseFormModal = ({ course, onClose, onSaved }) => {
  const isEdit = Boolean(course);

  const [form, setForm] = useState({
    title: course?.title || "",
    slug: course?.slug || "",
    description: course?.description || "",
    thumbnail: course?.thumbnail || "",
    price: course?.price ?? 0,
    duration: course?.duration || "",
    status: course?.status || "active",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((er) => ({ ...er, [name]: "" }));
  };

  const validate = () => {
    const er = {};
    if (!form.title.trim()) er.title = "Title is required";
    else if (form.title.length > 150) er.title = "Title must be 150 characters or less";

    if (!form.description.trim()) er.description = "Description is required";

    const price = Number(form.price);
    if (form.price === "" || Number.isNaN(price) || price < 0) {
      er.price = "Enter a price of 0 or more";
    }

    if (form.thumbnail && !/^https?:\/\//.test(form.thumbnail)) {
      er.thumbnail = "Thumbnail must be a full URL starting with http";
    }

    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;

    const payload = { ...form, price: Number(form.price) };
    // Empty slug: let the backend create it from the title
    if (!payload.slug.trim()) delete payload.slug;

    setSaving(true);
    try {
      const res = await fetch(
        isEdit ? `${baseUrl}/api/courses/${course._id}` : `${baseUrl}/api/courses`,
        {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json", ...authHeaders() },
          body: JSON.stringify(payload),
        }
      );
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Could not save course");

      onSaved(isEdit ? "Course updated" : "Course created");
    } catch (err) {
      setServerError(err.message || "Could not connect to server");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />

      <form
        onSubmit={handleSubmit}
        noValidate
        className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto bg-gray-950 border border-gray-800 rounded-2xl p-6 space-y-4"
      >
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">{isEdit ? "Edit Course" : "New Course"}</h2>
          <button type="button" onClick={onClose} className="text-gray-400 hover:text-white">
            ✕
          </button>
        </div>

        {serverError && (
          <div className="px-4 py-2 rounded-lg bg-red-900/40 text-red-300 text-sm">{serverError}</div>
        )}

        <div>
          <label className="block text-sm text-gray-300 mb-1">Title</label>
          <input name="title" value={form.title} onChange={handleChange} className={inputClass} />
          {errors.title && <p className="text-red-400 text-sm mt-1">{errors.title}</p>}
        </div>

        <div>
          <label className="block text-sm text-gray-300 mb-1">URL slug</label>
          <input name="slug" value={form.slug} onChange={handleChange} placeholder="Leave blank to create from title" className={inputClass} />
          <p className="text-gray-500 text-xs mt-1">Used in the course page address, for example /courses/fire-marshal</p>
        </div>

        <div>
          <label className="block text-sm text-gray-300 mb-1">Description</label>
          <textarea name="description" rows={4} value={form.description} onChange={handleChange} className={inputClass} />
          {errors.description && <p className="text-red-400 text-sm mt-1">{errors.description}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-300 mb-1">Price (£)</label>
            <input name="price" type="number" step="0.01" min="0" value={form.price} onChange={handleChange} className={inputClass} />
            {errors.price && <p className="text-red-400 text-sm mt-1">{errors.price}</p>}
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1">Duration</label>
            <input name="duration" value={form.duration} onChange={handleChange} placeholder="e.g. 6 days" className={inputClass} />
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-300 mb-1">Thumbnail image URL</label>
          <input name="thumbnail" value={form.thumbnail} onChange={handleChange} placeholder="https://..." className={inputClass} />
          {errors.thumbnail && <p className="text-red-400 text-sm mt-1">{errors.thumbnail}</p>}
        </div>

        <div>
          <label className="block text-sm text-gray-300 mb-1">Status</label>
          <select name="status" value={form.status} onChange={handleChange} className={inputClass}>
            <option value="active">Active (visible to students)</option>
            <option value="inactive">Inactive (hidden)</option>
          </select>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg border border-gray-600 hover:bg-gray-800">
            Cancel
          </button>
          <button type="submit" disabled={saving} className="px-5 py-2 rounded-lg bg-green-500 hover:bg-green-600 font-semibold disabled:opacity-60">
            {saving ? "Saving..." : isEdit ? "Save changes" : "Create course"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CourseFormModal;