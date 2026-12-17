"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { W } from "@/components/anim/Split";
import { BRAND } from "@/lib/brands";

const REVIEWS = BRAND.reviews;

export function Reviews() {
  const track = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const curRef = useRef(0);

  const cards = () => Array.from(track.current?.querySelectorAll<HTMLElement>(".rc") ?? []);
  const go = useCallback((i: number) => {
    const tr = track.current, cs = cards();
    if (!tr || !cs.length) return;
    const n = (i + cs.length) % cs.length;
    tr.scrollTo({ left: cs[n].offsetLeft - (tr.clientWidth - cs[n].offsetWidth) / 2, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const tr = track.current;
    if (!tr) return;
    const onScroll = () => {
      const c = tr.scrollLeft + tr.clientWidth / 2;
      let b = 0, d = 1e9;
      cards().forEach((el, i) => { const m = Math.abs(el.offsetLeft + el.offsetWidth / 2 - c); if (m < d) { d = m; b = i; } });
      curRef.current = b;
      setCur(b);
    };
    tr.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    const auto = setInterval(() => go(curRef.current + 1), 4500);
    const stop = () => clearInterval(auto);
    tr.addEventListener("pointerenter", stop);
    return () => { tr.removeEventListener("scroll", onScroll); tr.removeEventListener("pointerenter", stop); clearInterval(auto); };
  }, [go]);

  return (
    <section className="reviews" id="reviews">
      <div className="mesh"><i /><i /><i /></div>
      <div className="dotgrid" />
      <div className="sec-h rv wrap">
        <span className="tag">Reviews</span>
        <h2 className="split"><W>What Our</W> <span className="red"><W>Clients</W></span> <W>Say</W></h2>
      </div>
      <div
        className="track"
        id="track"
        ref={track}
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(cur + 1); if (e.key === "ArrowLeft") go(cur - 1); }}
      >
        {REVIEWS.map((r, i) => (
          <div className={`rc${i === cur ? " act" : ""}`} key={i}>
            <span className="qm">”</span>
            <div className="st" aria-label={`${r.stars} out of 5 stars`}>{"★".repeat(r.stars)}</div>
            <q>{r.text}</q>
            <div className="who">
              <span className="av">{r.name[0]}</span>
              <div>{r.name}<small>Google review</small></div>
            </div>
          </div>
        ))}
      </div>
      <div className="rnav">
        <button id="rp" aria-label="Previous review" onClick={() => go(cur - 1)}>
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.6" strokeLinecap="round"><path d="m15 18-6-6 6-6" /></svg>
        </button>
        <div className="dots" id="dots">{REVIEWS.map((_, i) => <i key={i} className={i === cur ? "on" : ""} />)}</div>
        <button id="rn" aria-label="Next review" onClick={() => go(cur + 1)}>
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.6" strokeLinecap="round"><path d="m9 18 6-6-6-6" /></svg>
        </button>
      </div>
      <p className="gsum">
        <b>{BRAND.google.rating.toFixed(1)}</b> <span className="st">★★★★★</span> from {BRAND.google.count} reviews on Google ·{" "}
        <a href={BRAND.google.url} target="_blank" rel="noopener noreferrer">Read all reviews</a>
      </p>
    </section>
  );
}
