import { useRef, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getListing } from "../../data/listings";
import { useTenant } from "../../contexts/TenantContext";

const MoveInRecord = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getBooking, updateBooking } = useTenant();
  const booking = getBooking(id);
  const listing = booking ? getListing(booking.listingId) : null;

  const [photos, setPhotos] = useState([]);
  const [video, setVideo] = useState(null);
  const [saved, setSaved] = useState(false);
  const photoInput = useRef(null);
  const videoInput = useRef(null);

  if (!booking || !listing) {
    return (
      <div className="text-center py-20">
        <h1 className="font-display font-bold text-2xl text-ink">Booking not found</h1>
        <Link to="/tenant/bookings" className="mt-4 inline-block btn-primary text-sm">My bookings</Link>
      </div>
    );
  }

  const readFile = (file) =>
    new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () =>
        resolve({ url: reader.result, name: file.name, size: file.size });
      reader.readAsDataURL(file);
    });

  const onPhotos = async (e) => {
    const files = Array.from(e.target.files || []);
    const next = await Promise.all(files.slice(0, 8).map(readFile));
    setPhotos((p) => [...p, ...next]);
    e.target.value = "";
  };

  const onVideo = async (e) => {
    const file = e.target.files?.[0];
    if (file) setVideo({ name: file.name, size: file.size });
    e.target.value = "";
  };

  const handleSave = () => {
    updateBooking(booking.id, { moveInSaved: true });
    setSaved(true);
  };

  if (saved) {
    return (
      <div className="max-w-lg mx-auto">
        <div className="bg-white rounded-3xl p-7 sm:p-10 ring-1 ring-border/60 shadow-sm text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-success/10 flex items-center justify-center animate-fade-in">
            <svg className="w-8 h-8 text-success" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="mt-5 font-display font-bold text-2xl text-ink">Move-in record saved</h1>
          <p className="mt-2 text-sm text-muted">
            Thanks for documenting the property&apos;s condition at {listing.title}.
          </p>
          <button onClick={() => navigate(`/tenant/bookings/${booking.id}/review`)} className="mt-7 w-full btn-primary py-3.5 text-sm">
            Leave a Review
          </button>
          <Link to="/tenant/bookings" className="mt-3 block text-sm font-semibold text-muted hover:text-ink transition-colors">
            Back to My Bookings
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="font-display font-bold text-2xl text-ink">Document your move-in</h1>
      <p className="mt-1 text-muted text-sm">
        Capture the property&apos;s condition when you move in.
      </p>

      {/* Photos */}
      <div className="mt-6">
        <h2 className="font-semibold text-ink text-sm">Photos</h2>
        <input ref={photoInput} type="file" accept="image/*" multiple hidden onChange={onPhotos} />
        <button
          onClick={() => photoInput.current?.click()}
          className="mt-3 w-full border-2 border-dashed border-border hover:border-primary rounded-2xl py-8 text-muted hover:text-primary transition-colors"
        >
          <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          <span className="mt-2 block text-sm font-semibold">+ Add Photos</span>
        </button>

        {photos.length > 0 && (
          <div className="mt-3 grid grid-cols-3 gap-2.5">
            {photos.map((p, i) => (
              <div key={i} className="relative rounded-xl overflow-hidden aspect-square bg-background group">
                <img src={p.url} alt={p.name} className="w-full h-full object-cover" />
                <span className="absolute bottom-1 left-1 right-1 bg-black/60 text-white text-[9px] px-1.5 py-0.5 rounded">
                  Uploaded just now
                </span>
                <button
                  onClick={() => setPhotos((arr) => arr.filter((_, x) => x !== i))}
                  className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/60 text-white flex items-center justify-center"
                  aria-label="Remove photo"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Video */}
      <div className="mt-6">
        <h2 className="font-semibold text-ink text-sm">Video</h2>
        <input ref={videoInput} type="file" accept="video/*" hidden onChange={onVideo} />
        {video ? (
          <div className="mt-3 flex items-center justify-between bg-white rounded-2xl ring-1 ring-border p-4">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink truncate">{video.name}</p>
                <p className="text-xs text-muted/70">Uploaded just now</p>
              </div>
            </div>
            <button onClick={() => setVideo(null)} className="text-sm text-error font-medium shrink-0">
              Remove
            </button>
          </div>
        ) : (
          <button
            onClick={() => videoInput.current?.click()}
            className="mt-3 w-full border-2 border-dashed border-border hover:border-primary rounded-2xl py-6 text-muted hover:text-primary transition-colors"
          >
            <svg className="w-7 h-7 mx-auto" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span className="mt-1.5 block text-sm font-semibold">+ Add Video</span>
          </button>
        )}
      </div>

      <button onClick={handleSave} className="mt-7 w-full btn-primary py-3.5 text-sm">
        Save Move-In Record
      </button>
    </div>
  );
};

export default MoveInRecord;
