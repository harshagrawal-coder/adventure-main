import { useState } from "react";
import { useBlogs } from "../../context/BlogContext";

const initialState = {
  title: "",
  category: "",
  author: "",
  readTime: "",
  excerpt: "",
  content: "",
  image: "",
};

const inputClassName =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-orange-300 focus:ring-2 focus:ring-orange-500/20";

const AddBlog = () => {
  const { addBlog } = useBlogs();
  const [formData, setFormData] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    addBlog(formData);
    setSubmitted(true);
    setFormData(initialState);
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-black uppercase tracking-[0.3em] text-orange-500">Add Blog</p>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900">Create New Post</h2>
      </div>

      <div className="rounded-[1.75rem] bg-white p-6 shadow-md">
        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
          <input name="title" value={formData.title} onChange={handleChange} placeholder="Blog Title" className={`${inputClassName} md:col-span-2`} required />
          <input name="category" value={formData.category} onChange={handleChange} placeholder="Category" className={inputClassName} required />
          <input name="author" value={formData.author} onChange={handleChange} placeholder="Author" className={inputClassName} required />
          <input name="readTime" value={formData.readTime} onChange={handleChange} placeholder="Read Time (e.g. 5 min read)" className={`${inputClassName} md:col-span-2`} />
          <textarea
            name="excerpt"
            value={formData.excerpt}
            onChange={handleChange}
            placeholder="Short Excerpt"
            rows="3"
            className={`${inputClassName} resize-none md:col-span-2`}
          />
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            placeholder="Full Blog Content"
            rows="8"
            className={`${inputClassName} resize-none md:col-span-2`}
          />

          <div className="md:col-span-2 flex items-center justify-between gap-4 pt-2">
            <p className="text-sm text-slate-500">You can hook this up to a database later.</p>
            <button className="rounded-full bg-slate-950 px-6 py-3 text-[11px] font-black uppercase tracking-[0.18em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600">
              Publish Post
            </button>
          </div>
        </form>

        {submitted ? (
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
            Blog post submitted successfully!
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default AddBlog;
