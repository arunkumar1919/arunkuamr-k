import { useRef, useState, type PointerEvent } from "react";

/** Before/After image comparison slider. */
export function BeforeAfter({
  before,
  after,
  altBefore = "Before",
  altAfter = "After",
}: {
  before: string;
  after: string;
  altBefore?: string;
  altAfter?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);

  function move(clientX: number) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const pct = ((clientX - r.left) / r.width) * 100;
    setPos(Math.max(0, Math.min(100, pct)));
  }

  return (
    <div
      ref={ref}
      className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl select-none glass"
      onPointerDown={(e: PointerEvent<HTMLDivElement>) => {
        (e.target as HTMLElement).setPointerCapture(e.pointerId);
        move(e.clientX);
      }}
      onPointerMove={(e) => {
        if (e.buttons === 1) move(e.clientX);
      }}
    >
      <img src={after} alt={altAfter} className="absolute inset-0 h-full w-full object-cover" />
      <div
        className="absolute inset-y-0 left-0 overflow-hidden"
        style={{ width: `${pos}%` }}
      >
        <img
          src={before}
          alt={altBefore}
          className="h-full w-full object-cover"
          style={{ width: `${100 / (pos / 100)}%`, maxWidth: "none" }}
        />
      </div>
      <div
        className="pointer-events-none absolute inset-y-0 w-px bg-white/80 shadow-[0_0_20px_2px_rgba(255,255,255,0.6)]"
        style={{ left: `${pos}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-10 w-10 rounded-full glass-strong flex items-center justify-center text-xs font-semibold">
          ⇔
        </div>
      </div>
      <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[10px] uppercase tracking-widest text-white/80 backdrop-blur">
        Before
      </span>
      <span className="absolute right-3 top-3 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[10px] uppercase tracking-widest text-white/80 backdrop-blur">
        After
      </span>
    </div>
  );
}
