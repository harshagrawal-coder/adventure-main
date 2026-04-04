import { useState } from "react";
import { useBlogs } from "../../context/BlogContext";
import { FaTimes } from "react-icons/fa";

const Blog = () => {
  const { blogs, deleteBlog, editBlog } = useBlogs();
  const [editingBlog, setEditingBlog] = useState(null);

  const handleEditSubmit = (e) => {
    e.preventDefault();
    editBlog(editingBlog);
    setEditingBlog(null);
  };
  
  const inputClass = "w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-violet-500 focus:ring-1 focus:ring-violet-500 outline-none";

  return (
  <div className="space-y-6">
    <div>
      <p className="text-[11px] font-black uppercase tracking-[0.3em] text-orange-500">Blog Content</p>
      <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900">Manage Articles</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        Review and organize your travel stories and guides.
      </p>
    </div>

    <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
      {blogs.map((post) => (
        <div key={post.id} className="rounded-[1.5rem] bg-white p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col">
          <div className="mb-4 flex items-center justify-between">
            <span className="rounded-full bg-orange-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-orange-600">
              {post.category}
            </span>
            <span className="text-sm font-bold text-slate-500">{post.readTime}</span>
          </div>
          <img 
            src={post.image} 
            alt={post.title} 
            className="mb-4 h-40 w-full object-cover rounded-xl"
          />
          <h3 className="text-lg font-black tracking-tight text-slate-900 line-clamp-2">{post.title}</h3>
          <p className="mt-2 text-sm text-slate-500 line-clamp-2">
            {post.excerpt}
          </p>
          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
            <span className="text-sm font-bold text-slate-400">{post.author}</span>
            <div className="flex gap-3">
              <button onClick={() => setEditingBlog(post)} className="text-[10px] font-black uppercase tracking-[0.1em] text-violet-500 hover:text-violet-700">
                Edit Post
              </button>
              <button onClick={() => deleteBlog(post.id)} className="text-[10px] font-black uppercase tracking-[0.1em] text-red-500 hover:text-red-700">
                Delete Post
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>

    {editingBlog && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
        <div className="w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl overflow-y-auto max-h-[90vh]">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-xl font-black text-slate-900">Edit Blog Post</h3>
            <button onClick={() => setEditingBlog(null)} className="text-slate-400 hover:text-slate-900 p-2"><FaTimes size={20}/></button>
          </div>
          <form onSubmit={handleEditSubmit} className="space-y-4">
            <input value={editingBlog.title} onChange={e => setEditingBlog({...editingBlog, title: e.target.value})} className={inputClass} placeholder="Blog Title" required />
            <div className="flex gap-4">
              <input value={editingBlog.category} onChange={e => setEditingBlog({...editingBlog, category: e.target.value})} className={inputClass} placeholder="Category" />
              <input value={editingBlog.author} onChange={e => setEditingBlog({...editingBlog, author: e.target.value})} className={inputClass} placeholder="Author" />
            </div>
            <textarea value={editingBlog.excerpt} onChange={e => setEditingBlog({...editingBlog, excerpt: e.target.value})} className={`${inputClass} resize-none`} rows="2" placeholder="Excerpt" />
            <textarea value={editingBlog.content} onChange={e => setEditingBlog({...editingBlog, content: e.target.value})} className={`${inputClass} resize-none`} rows="5" placeholder="Content" />
            <button type="submit" className="w-full rounded-xl bg-violet-600 py-4 text-[12px] font-black uppercase tracking-widest text-white hover:bg-violet-700">Save Changes</button>
          </form>
        </div>
      </div>
    )}
  </div>
  );
};

export default Blog;
