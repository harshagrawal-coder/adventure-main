import { useState } from "react";
import { useGallery } from "../../context/GalleryContext";

const Gallery = () => {
  const { images, deleteImage, addImage } = useGallery();
  const [newUrl, setNewUrl] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newUrl) return;
    addImage({ title: "New Upload", location: "Unknown", category: "Adventure", image: newUrl });
    setNewUrl("");
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-black uppercase tracking-[0.3em] text-orange-500">Gallery</p>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900">Media Library</h2>
      </div>

      <div className="rounded-[1.5rem] bg-white p-6 shadow-md mb-6 max-w-2xl">
        <h3 className="font-bold text-slate-900 mb-4">Add New Image</h3>
        <form onSubmit={handleAdd} className="flex flex-col sm:flex-row gap-4">
          <input
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
            placeholder="Paste image URL here..."
            className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-orange-300 focus:ring-2 focus:ring-orange-500/20 outline-none"
          />
          <button type="submit" className="rounded-xl bg-slate-950 px-6 py-3 font-black text-white hover:bg-orange-600 transition-colors uppercase tracking-widest text-[11px]">
            Upload Image
          </button>
        </form>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {images.map((img) => (
          <div key={img.id} className="group relative overflow-hidden rounded-[1.5rem] shadow-md">
            <img src={img.image} alt={img.title} className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            <div className="absolute inset-0 bg-slate-950/0 transition-colors duration-300 group-hover:bg-slate-950/40" />
            <button onClick={() => deleteImage(img.id)} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-300 group-hover:opacity-100 rounded-full bg-white px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50">
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
