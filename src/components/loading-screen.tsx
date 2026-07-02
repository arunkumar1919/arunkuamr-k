import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [gone, setGone] = useState(false);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFade(true), 900);
    const t2 = setTimeout(() => setGone(true), 1500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (gone) return null;
  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-background transition-opacity duration-500 ${
        fade ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-brand opacity-25 blur-[120px]" />
      </div>
      <div className="flex flex-col items-center gap-6">
        <div className="relative flex h-20 w-20 items-center justify-center">
          <span className="absolute inset-0 rounded-full border border-white/10" />
          <span
            className="absolute inset-0 rounded-full border-2 border-transparent"
            style={{ borderTopColor: "var(--brand)", borderRightColor: "var(--brand-2)", animation: "spin 1.1s linear infinite" }}
          />
          <span className="font-display text-xl font-bold text-gradient-brand">AK</span>
        </div>
        <div className="h-[2px] w-40 overflow-hidden rounded-full bg-white/8">
          <div className="h-full w-1/2 bg-gradient-brand" style={{ animation: "load 1.2s ease-in-out infinite" }} />
        </div>
        <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Arunkumar K</p>
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}@keyframes load{0%{transform:translateX(-100%)}100%{transform:translateX(200%)}}`}</style>
    </div>
  );
}
