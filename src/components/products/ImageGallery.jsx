import { useEffect, useState } from "react";

export default function ImageGallery({ images, alt }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") setIsZoomOpen(false);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-[88px_1fr]">
        <div className="flex gap-3 overflow-x-auto sm:flex-col">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActiveImageIndex(index)}
              className={`h-20 w-20 flex-none overflow-hidden rounded-xl border-2 ${
                activeImageIndex === index
                  ? "border-brand-600"
                  : "border-transparent"
              }`}
              aria-label={`View image ${index + 1}`}
              aria-current={
                activeImageIndex === index ? "true" : undefined
              }
            >
              <img
                src={image}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIsZoomOpen(true)}
          className="group relative aspect-square overflow-hidden rounded-3xl bg-slate-100 text-start dark:bg-slate-800"
          aria-label={`Zoom ${alt}`}
        >
          <img
            src={images[activeImageIndex]}
            alt={alt}
            decoding="async"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute bottom-4 end-4 rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-slate-900 shadow-sm backdrop-blur">
            Click to zoom
          </span>
        </button>
      </div>

      {isZoomOpen && (
        <div
          className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Zoomed view of ${alt}`}
          onClick={() => setIsZoomOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsZoomOpen(false)}
            className="absolute end-5 top-5 rounded-full bg-white px-4 py-2 text-xl text-slate-900"
            aria-label="Close zoom"
          >
            ×
          </button>
          <img
            src={images[activeImageIndex]}
            alt={alt}
            className="max-h-[90vh] max-w-[90vw] cursor-zoom-in object-contain transition duration-300 hover:scale-150"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
