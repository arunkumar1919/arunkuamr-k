import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export function Lightbox({
  images,
  index,
  onClose,
  onIndex,
}: {
  images: string[];
  index: number;
  onClose: () => void;
  onIndex: (n: number) => void;
}) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index + 1) % images.length);
      if (e.key === "ArrowLeft") onIndex((index - 1 + images.length) % images.length);
    }
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, images.length, onClose, onIndex]);

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 backdrop-blur-md">
      <button
        onClick={onClose}
        className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full glass text-white"
        aria-label="Close"
      >
        <X size={18} />
      </button>
      <button
        onClick={() => onIndex((index - 1 + images.length) % images.length)}
        className="absolute left-5 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full glass text-white"
        aria-label="Previous"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        onClick={() => onIndex((index + 1) % images.length)}
        className="absolute right-5 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full glass text-white"
        aria-label="Next"
      >
        <ChevronRight size={18} />
      </button>
      <img
        src={images[index]}
        alt=""
        className="max-h-[86vh] max-w-[92vw] rounded-2xl object-contain shadow-2xl"
      />
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs text-white/70">
        {index + 1} / {images.length}
      </div>
    </div>
  );
}

export function useLightbox() {
  const [state, setState] = useState<{ images: string[]; index: number } | null>(null);
  return {
    open: (images: string[], index = 0) => setState({ images, index }),
    close: () => setState(null),
    node: state ? (
      <Lightbox
        images={state.images}
        index={state.index}
        onClose={() => setState(null)}
        onIndex={(n) => setState({ ...state, index: n })}
      />
    ) : null,
  };
}
