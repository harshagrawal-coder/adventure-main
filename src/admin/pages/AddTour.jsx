import { useState } from "react";
import { useTours } from "../../context/TourContext";
import { readImageFileAsDataUrl } from "../../utils/readImageFileAsDataUrl";

const initialState = {
  name: "",
  city: "",
  state: "",
  mood: "",
  days: "",
  price: "",
  bestTimeToVisit: "",
  prec: "",
  image: "",
};

const inputClassName =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-orange-300 focus:ring-2 focus:ring-orange-500/20";

const AddTour = () => {
  const { addTour } = useTours();
  const [formData, setFormData] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setSubmitted(false);
    setUploadError("");
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploadingImage(true);
    setUploadError("");
    setSubmitted(false);

    try {
      const image = await readImageFileAsDataUrl(file);
      setFormData((current) => ({ ...current, image }));
    } catch (error) {
      setUploadError(error.message);
    } finally {
      setIsUploadingImage(false);
      event.target.value = "";
    }
  };

  const handleRemoveImage = () => {
    setFormData((current) => ({ ...current, image: "" }));
    setUploadError("");
    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    addTour(formData);
    setSubmitted(true);
    setUploadError("");
    setFormData(initialState);
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-black uppercase tracking-[0.3em] text-orange-500">
          Add Tour
        </p>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900">
          Create a New Tour
        </h2>
      </div>

      <div className="rounded-[1.75rem] bg-white p-6 shadow-md">
        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Tour title"
            className={inputClassName}
            required
          />
          <input
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder="City"
            className={inputClassName}
            required
          />
          <input
            name="state"
            value={formData.state}
            onChange={handleChange}
            placeholder="State"
            className={inputClassName}
            required
          />
          <input
            name="mood"
            value={formData.mood}
            onChange={handleChange}
            placeholder="Mood / category"
            className={inputClassName}
            required
          />
          <input
            name="days"
            value={formData.days}
            onChange={handleChange}
            placeholder="Duration"
            className={inputClassName}
            required
          />
          <input
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="Starting price"
            className={inputClassName}
            required
          />
          <input
            name="bestTimeToVisit"
            value={formData.bestTimeToVisit}
            onChange={handleChange}
            placeholder="Best time to visit"
            className={inputClassName}
          />

          <label className="flex flex-col gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-4 py-3 text-sm text-slate-600">
            <span className="font-semibold text-slate-800">Upload tour image</span>
            <input type="file" accept="image/*" onChange={handleImageUpload} className="text-sm" />
            <span className="text-xs text-slate-500">
              {isUploadingImage
                ? "Uploading image..."
                : "Choose an image from your device to save with this tour."}
            </span>
          </label>

          <input
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="Or paste an image URL"
            className={`${inputClassName} md:col-span-2`}
          />

          {uploadError ? (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 md:col-span-2">
              {uploadError}
            </div>
          ) : null}

          {formData.image ? (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 md:col-span-2">
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-slate-800">Image Preview</p>
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="rounded-full border border-slate-200 px-3 py-1 text-[11px] font-black uppercase tracking-[0.14em] text-slate-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-500"
                >
                  Remove Image
                </button>
              </div>
              <img
                src={formData.image}
                alt="Tour preview"
                className="h-56 w-full rounded-[1rem] object-cover"
              />
            </div>
          ) : null}

          <textarea
            name="prec"
            value={formData.prec}
            onChange={handleChange}
            placeholder="Short tour description"
            rows="5"
            className={`${inputClassName} resize-none md:col-span-2`}
          />

          <div className="flex items-center justify-between gap-4 pt-2 md:col-span-2">
            <p className="text-sm text-slate-500">
              New tours are saved locally for now, including uploaded images.
            </p>
            <button className="rounded-full bg-slate-950 px-6 py-3 text-[11px] font-black uppercase tracking-[0.18em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600">
              Save Tour
            </button>
          </div>
        </form>

        {submitted ? (
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
            Tour saved successfully, including its image.
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default AddTour;
