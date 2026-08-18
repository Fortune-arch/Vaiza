import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLandlord } from "../../contexts/LandlordContext";
import { formatPrice } from "../../data/listings";

const TYPES = [
  "Single Room",
  "Studio",
  "1 Bedroom",
  "2 Bedroom",
  "3 Bedroom",
  "4 Bedroom",
  "Duplex",
  "Terrace",
  "Commercial",
];

const AMENITIES = [
  "24/7 Security",
  "Parking",
  "Water Supply",
  "Solar Power",
  "Tiled Floors",
  "CCTV",
  "Fitted Kitchen",
  "Air Conditioning",
  "Prepaid Meter",
  "Fenced Compound",
];

const FALLBACK_IMAGES = {
  "Single Room": "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
  Studio: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
  "1 Bedroom": "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=900&q=80",
  "2 Bedroom": "https://images.unsplash.com/photo-1560518341226-4cc34cd9e235?auto=format&fit=crop&w=900&q=80",
  "3 Bedroom": "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=80",
  "4 Bedroom": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
  Duplex: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
  Terrace: "https://images.unsplash.com/photo-1600607688946-ce5a6ca6e6ef?auto=format&fit=crop&w=900&q=80",
  Commercial: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=80",
};

const Stepper = ({ label, value, onChange }) => (
  <div>
    <p className="text-xs font-semibold text-ink mb-1.5">{label}</p>
    <div className="flex items-center rounded-xl ring-1 ring-border bg-white overflow-hidden w-fit">
      <button
        type="button"
        onClick={() => onChange(Math.max(0, value - 1))}
        className="w-10 h-10 text-lg text-muted hover:text-ink hover:bg-background transition-colors"
        aria-label={`Decrease ${label}`}
      >
        −
      </button>
      <span className="w-10 text-center text-sm font-bold text-ink">{value}</span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        className="w-10 h-10 text-lg text-muted hover:text-ink hover:bg-background transition-colors"
        aria-label={`Increase ${label}`}
      >
        +
      </button>
    </div>
  </div>
);

const AddProperty = () => {
  const { addProperty } = useLandlord();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    type: "2 Bedroom",
    location: "",
    address: "",
    beds: 2,
    baths: 2,
    annualRent: "",
    description: "",
    status: "listed",
    amenities: [],
  });
  const [photos, setPhotos] = useState([]);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const toggleAmenity = (a) =>
    setForm((f) => ({
      ...f,
      amenities: f.amenities.includes(a) ? f.amenities.filter((x) => x !== a) : [...f.amenities, a],
    }));

  const handlePhotos = (e) => {
    const files = Array.from(e.target.files || []).slice(0, 6 - photos.length);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => setPhotos((p) => [...p, reader.result]);
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.title.trim()) errs.title = "Property name is required";
    if (!form.location.trim()) errs.location = "Location is required";
    if (!form.address.trim()) errs.address = "Address is required";
    if (!form.annualRent || Number(form.annualRent) <= 0) errs.annualRent = "Enter a valid annual rent";
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setSaving(true);
    const annual = Number(form.annualRent);
    const monthly = Math.round(annual / 12);
    const fallback = FALLBACK_IMAGES[form.type] || FALLBACK_IMAGES["2 Bedroom"];
    const property = {
      id: `lp-${Date.now()}`,
      title: form.title.trim(),
      type: form.type,
      location: form.location.trim(),
      address: form.address.trim(),
      status: form.status,
      rent: `₦${formatPrice(annual)}/year`,
      monthlyRent: monthly,
      beds: form.beds,
      baths: form.baths,
      amenities: form.amenities,
      description: form.description.trim() || "No description provided yet.",
      photos: photos.length ? photos : [fallback],
      image: photos[0] || fallback,
      agent: "",
      agentPhoto: "",
    };

    setTimeout(() => {
      addProperty(property);
      navigate("/landlord/properties");
    }, 700);
  };

  const inputCls = (key) =>
    `w-full rounded-xl bg-white ring-1 ring-border px-4 py-2.5 text-sm text-ink outline-none focus:ring-2 focus:ring-primary/30 transition-shadow placeholder:text-muted/60 ${
      errors[key] ? "ring-error/60 focus:ring-error/30" : ""
    }`;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <Link to="/landlord/properties" className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-ink transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to Properties
        </Link>
        <h1 className="mt-3 font-display font-bold text-2xl sm:text-3xl text-ink">Add Property</h1>
        <p className="mt-1 text-muted text-sm">Add a property to your portfolio. It can be listed for rent right away.</p>
      </div>

      <form onSubmit={onSubmit} className="space-y-6">
        {/* Photos */}
        <section className="bg-white rounded-2xl p-6 ring-1 ring-border/60">
          <h2 className="font-display font-bold text-lg text-ink">Photos</h2>
          <p className="text-xs text-muted mt-0.5">Upload up to 6 photos. The first photo is the cover.</p>
          <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 gap-3">
            {photos.map((src, i) => (
              <div key={i} className="relative aspect-square rounded-xl overflow-hidden ring-1 ring-border group">
                <img src={src} alt={`Photo ${i + 1}`} className="w-full h-full object-cover" />
                {i === 0 && (
                  <span className="absolute top-1.5 left-1.5 rounded-md bg-ink/70 text-white text-[10px] font-bold px-2 py-0.5">
                    Cover
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setPhotos((p) => p.filter((_, x) => x !== i))}
                  className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-ink/70 text-white flex items-center justify-center hover:bg-error transition-colors"
                  aria-label="Remove photo"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
            {photos.length < 6 && (
              <label className="aspect-square rounded-xl border-2 border-dashed border-border flex flex-col items-center justify-center gap-1.5 cursor-pointer text-muted hover:text-primary hover:border-primary/40 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                <span className="text-xs font-semibold">Add photo</span>
                <input type="file" accept="image/*" multiple onChange={handlePhotos} className="hidden" />
              </label>
            )}
          </div>
        </section>

        {/* Details */}
        <section className="bg-white rounded-2xl p-6 ring-1 ring-border/60 space-y-5">
          <h2 className="font-display font-bold text-lg text-ink">Property Details</h2>

          <div>
            <label className="text-xs font-semibold text-ink mb-1.5 block">Property name *</label>
            <input
              type="text"
              value={form.title}
              onChange={set("title")}
              placeholder="e.g. Modern 2 Bedroom Flat"
              className={inputCls("title")}
            />
            {errors.title && <p className="text-xs text-error mt-1.5">{errors.title}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="text-xs font-semibold text-ink mb-1.5 block">Property type *</label>
              <select value={form.type} onChange={set("type")} className={inputCls("type")}>
                {TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-ink mb-1.5 block">Listing status</label>
              <div className="flex gap-2">
                {[
                  { key: "listed", label: "List for Rent" },
                  { key: "unlisted", label: "Keep Unlisted" },
                ].map((s) => (
                  <button
                    type="button"
                    key={s.key}
                    onClick={() => setForm((f) => ({ ...f, status: s.key }))}
                    className={`flex-1 rounded-xl px-4 py-2.5 text-sm font-semibold ring-1 transition-colors ${
                      form.status === s.key
                        ? "bg-primary/10 text-primary ring-primary/30"
                        : "bg-white text-muted ring-border hover:text-ink"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-ink mb-1.5 block">Location (area) *</label>
            <input
              type="text"
              value={form.location}
              onChange={set("location")}
              placeholder="e.g. GRA, Aba"
              className={inputCls("location")}
            />
            {errors.location && <p className="text-xs text-error mt-1.5">{errors.location}</p>}
          </div>

          <div>
            <label className="text-xs font-semibold text-ink mb-1.5 block">Full address *</label>
            <input
              type="text"
              value={form.address}
              onChange={set("address")}
              placeholder="e.g. GRA, Aba, Abia State"
              className={inputCls("address")}
            />
            {errors.address && <p className="text-xs text-error mt-1.5">{errors.address}</p>}
          </div>

          <div className="grid grid-cols-2 gap-5">
            <Stepper label="Bedrooms" value={form.beds} onChange={(v) => setForm((f) => ({ ...f, beds: v }))} />
            <Stepper label="Bathrooms" value={form.baths} onChange={(v) => setForm((f) => ({ ...f, baths: v }))} />
          </div>

          <div>
            <label className="text-xs font-semibold text-ink mb-1.5 block">Rent price (₦/year) *</label>
            <input
              type="number"
              min="0"
              value={form.annualRent}
              onChange={set("annualRent")}
              placeholder="e.g. 1500000"
              className={inputCls("annualRent")}
            />
            {form.annualRent && Number(form.annualRent) > 0 && (
              <p className="text-xs text-muted mt-1.5">
                ≈ {formatPrice(Math.round(Number(form.annualRent) / 12))}/month
              </p>
            )}
            {errors.annualRent && <p className="text-xs text-error mt-1.5">{errors.annualRent}</p>}
          </div>
        </section>

        {/* Amenities */}
        <section className="bg-white rounded-2xl p-6 ring-1 ring-border/60">
          <h2 className="font-display font-bold text-lg text-ink">Amenities</h2>
          <p className="text-xs text-muted mt-0.5">Select what this property offers.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {AMENITIES.map((a) => {
              const active = form.amenities.includes(a);
              return (
                <button
                  type="button"
                  key={a}
                  onClick={() => toggleAmenity(a)}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold ring-1 transition-colors ${
                    active ? "bg-primary text-white ring-primary" : "bg-white text-muted ring-border hover:text-ink"
                  }`}
                >
                  {active && "✓ "}
                  {a}
                </button>
              );
            })}
          </div>
        </section>

        {/* Description */}
        <section className="bg-white rounded-2xl p-6 ring-1 ring-border/60">
          <h2 className="font-display font-bold text-lg text-ink">Description</h2>
          <textarea
            value={form.description}
            onChange={set("description")}
            rows={4}
            placeholder="Describe the property — condition, features, neighborhood..."
            className={`mt-4 w-full rounded-xl bg-white ring-1 ring-border px-4 py-3 text-sm text-ink outline-none focus:ring-2 focus:ring-primary/30 transition-shadow placeholder:text-muted/60 resize-none`}
          />
        </section>

        {/* Submit */}
        <div className="flex items-center gap-3 pb-4">
          <button type="submit" disabled={saving} className="btn-primary py-3 px-8 text-sm disabled:opacity-60">
            {saving ? "Adding property..." : "Save Property"}
          </button>
          <Link to="/landlord/properties" className="text-sm font-semibold text-muted hover:text-ink transition-colors">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
};

export default AddProperty;