import { useState } from "react";
import { useTours } from "../../context/TourContext";
import { getStartingPrice } from "../../components/tour/tourUtils";
import { FaTimes } from "react-icons/fa";
import { readImageFileAsDataUrl } from "../../utils/readImageFileAsDataUrl";

const inputClass =
  "w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500";

const getEditablePrice = (tour) => {
  if (tour.price) return String(tour.price);
  const matchedPrice = String(tour.priceRange || "").match(/\d[\d,]*/);
  return matchedPrice ? matchedPrice[0] : "";
};

const createEditDraft = (tour) => ({
  ...tour,
  price: getEditablePrice(tour),
  bestTimeToVisit: tour.bestTimeToVisit || tour.bestTime || "",
  prec: tour.prec || tour.description || "",
  image: tour.image || "",
});

const Tours = () => {
  const { tours, deleteTour, editTour } = useTours();
  const [editingTour, setEditingTour] = useState(null);
  const [uploadError, setUploadError] = useState("");
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  const openEditModal = (tour) => {
    setEditingTour(createEditDraft(tour));
    setUploadError("");
    setIsUploadingImage(false);
  };

  const closeEditModal = () => {
    setEditingTour(null);
    setUploadError("");
    setIsUploadingImage(false);
  };

  const handleEditSubmit = (event) => {
    event.preventDefault();
    editTour(editingTour);
    closeEditModal();
  };

  const handleEditImageUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploadingImage(true);
    setUploadError("");

    try {
      const image = await readImageFileAsDataUrl(file);
      setEditingTour((current) => (current ? { ...current, image } : current));
    } catch (error) {
      setUploadError(error.message);
    } finally {
      setIsUploadingImage(false);
      event.target.value = "";
    }
  };

  const handleEditChange = (field, value) => {
    setEditingTour((current) => (current ? { ...current, [field]: value } : current));
    setUploadError("");
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-black uppercase tracking-[0.3em] text-orange-500">Tours</p>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900">Tour Catalog</h2>
      </div>

      <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
        {tours.slice(0, 12).map((tour) => (
          <div
            key={tour.id}
            className="rounded-[1.5rem] bg-white p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            {tour.image ? (
              <img
                src={tour.image}
                alt={tour.name}
                className="mb-4 h-40 w-full rounded-[1rem] object-cover"
              />
            ) : null}
            <div className="mb-4 flex items-center justify-between">
              <span className="rounded-full bg-orange-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-orange-600">
                {tour.mood}
              </span>
              <span className="text-sm font-bold text-slate-500">{tour.days}</span>
            </div>
            <h3 className="text-xl font-black tracking-tight text-slate-900">{tour.name}</h3>
            <p className="mt-2 text-sm text-slate-500">
              {tour.city}, {tour.state}
            </p>
            <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4">
              <div className="flex items-center justify-between">
                <span className="text-lg font-black text-slate-900">
                  {getStartingPrice(tour.priceRange)}
                </span>
                <span className="text-sm font-bold text-slate-500">{tour.rating} rating</span>
              </div>
              <div className="mt-2 flex w-full gap-2">
                <button
                  onClick={() => openEditModal(tour)}
                  className="flex-1 rounded-full bg-slate-100 py-2 text-[10px] font-black uppercase text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-900"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteTour(tour.id)}
                  className="flex-1 rounded-full bg-red-50 py-2 text-[10px] font-black uppercase text-red-500 transition-colors hover:bg-red-500 hover:text-white"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editingTour ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-xl font-black text-slate-900">Edit Tour</h3>
              <button
                onClick={closeEditModal}
                className="p-2 text-slate-400 hover:text-slate-900"
              >
                <FaTimes size={20} />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="space-y-4">
              <input
                value={editingTour.name}
                onChange={(event) => handleEditChange("name", event.target.value)}
                className={inputClass}
                placeholder="Tour Name"
                required
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  value={editingTour.city}
                  onChange={(event) => handleEditChange("city", event.target.value)}
                  className={inputClass}
                  placeholder="City"
                />
                <input
                  value={editingTour.state}
                  onChange={(event) => handleEditChange("state", event.target.value)}
                  className={inputClass}
                  placeholder="State"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  value={editingTour.days}
                  onChange={(event) => handleEditChange("days", event.target.value)}
                  className={inputClass}
                  placeholder="Days"
                />
                <input
                  value={editingTour.price}
                  onChange={(event) => handleEditChange("price", event.target.value)}
                  className={inputClass}
                  placeholder="Base Price"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  value={editingTour.mood}
                  onChange={(event) => handleEditChange("mood", event.target.value)}
                  className={inputClass}
                  placeholder="Category / Mood"
                />
                <input
                  value={editingTour.bestTimeToVisit}
                  onChange={(event) => handleEditChange("bestTimeToVisit", event.target.value)}
                  className={inputClass}
                  placeholder="Best time to visit"
                />
              </div>

              <label className="flex flex-col gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-4 py-3 text-sm text-slate-600">
                <span className="font-semibold text-slate-800">Replace image</span>
                <input type="file" accept="image/*" onChange={handleEditImageUpload} className="text-sm" />
                <span className="text-xs text-slate-500">
                  {isUploadingImage
                    ? "Uploading image..."
                    : "Upload a new tour image from your device, or keep the current one below."}
                </span>
              </label>

              <input
                value={editingTour.image}
                onChange={(event) => handleEditChange("image", event.target.value)}
                className={inputClass}
                placeholder="Or paste an image URL"
              />

              {uploadError ? (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {uploadError}
                </div>
              ) : null}

              {editingTour.image ? (
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-slate-800">Current Preview</p>
                    <button
                      type="button"
                      onClick={() => handleEditChange("image", "")}
                      className="rounded-full border border-slate-200 px-3 py-1 text-[11px] font-black uppercase tracking-[0.14em] text-slate-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-500"
                    >
                      Remove Image
                    </button>
                  </div>
                  <img
                    src={editingTour.image}
                    alt={editingTour.name}
                    className="h-64 w-full rounded-[1rem] object-cover"
                  />
                </div>
              ) : null}

              <textarea
                value={editingTour.prec}
                onChange={(event) => handleEditChange("prec", event.target.value)}
                className={`${inputClass} min-h-32 resize-none`}
                placeholder="Short tour description"
              />

              <button
                type="submit"
                className="w-full rounded-xl bg-orange-600 py-4 text-[12px] font-black uppercase tracking-widest text-white hover:bg-orange-700"
              >
                Save Changes
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default Tours;
