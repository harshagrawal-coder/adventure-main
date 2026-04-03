import { useMemo, useState } from "react";
import toursData from "../../data/toursData.json";

const initialState = {
  name: "",
  email: "",
  phone: "",
  destination: "",
  travelDate: "",
  message: "",
};

const inputClassName =
  "w-full rounded-2xl border border-white/50 bg-white/80 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none backdrop-blur-md transition-all duration-300 placeholder:text-slate-400 focus:border-orange-300 focus:ring-2 focus:ring-orange-500/20";

const ContactForm = () => {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const destinations = useMemo(
    () => [...new Set(toursData.map((item) => item.name))].sort((a, b) => a.localeCompare(b)),
    []
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {};

    if (!formData.name.trim()) nextErrors.name = "Please enter your name.";
    if (!formData.email.trim()) nextErrors.email = "Please enter your email.";
    if (!/\S+@\S+\.\S+/.test(formData.email)) nextErrors.email = "Enter a valid email address.";
    if (!formData.phone.trim()) nextErrors.phone = "Please enter your phone number.";
    if (!formData.message.trim()) nextErrors.message = "Tell us a bit about your trip.";

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
    setFormData(initialState);
  };

  return (
    <div
      id="contact-form"
      className="rounded-[2rem] border border-white/50 bg-white/55 p-6 shadow-[0_22px_55px_rgba(15,23,42,0.08)] backdrop-blur-xl md:p-8"
    >
      <div className="mb-6">
        <p className="text-[11px] font-black uppercase tracking-[0.32em] text-orange-500">
          Trip Inquiry
        </p>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900">
          Tell us where you want to go.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Share a few details and our team will help shape a trip that fits your timing, mood, and
          budget.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              className={inputClassName}
            />
            {errors.name ? <p className="mt-2 text-xs font-medium text-red-500">{errors.name}</p> : null}
          </div>

          <div>
            <input
              type="email"
              name="email"
              placeholder="Email address"
              value={formData.email}
              onChange={handleChange}
              className={inputClassName}
            />
            {errors.email ? <p className="mt-2 text-xs font-medium text-red-500">{errors.email}</p> : null}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <input
              type="tel"
              name="phone"
              placeholder="Phone number"
              value={formData.phone}
              onChange={handleChange}
              className={inputClassName}
            />
            {errors.phone ? <p className="mt-2 text-xs font-medium text-red-500">{errors.phone}</p> : null}
          </div>

          <div>
            <select
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              className={inputClassName}
            >
              <option value="">Preferred destination</option>
              {destinations.map((destination) => (
                <option key={destination} value={destination}>
                  {destination}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <input
            type="date"
            name="travelDate"
            value={formData.travelDate}
            onChange={handleChange}
            className={inputClassName}
          />
          <div className="rounded-2xl border border-orange-100 bg-orange-50/80 px-4 py-3 text-sm leading-relaxed text-slate-600">
            Flexible dates? Mention that in the message and we&apos;ll suggest the best travel window.
          </div>
        </div>

        <div>
          <textarea
            name="message"
            rows="5"
            placeholder="Tell us about your trip style, budget, group size, or special requests."
            value={formData.message}
            onChange={handleChange}
            className={`${inputClassName} min-h-[150px] resize-none`}
          />
          {errors.message ? (
            <p className="mt-2 text-xs font-medium text-red-500">{errors.message}</p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="text-xs leading-relaxed text-slate-500">
            We usually reply within a few hours during the day.
          </p>
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-[11px] font-black uppercase tracking-[0.18em] text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-orange-500/25"
          >
            Send Inquiry
          </button>
        </div>

        {submitted ? (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
            Your inquiry is ready. Connect the form to your preferred backend or email service to
            receive submissions.
          </div>
        ) : null}
      </form>
    </div>
  );
};

export default ContactForm;
