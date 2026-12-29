"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { W } from "@/components/anim/Split";
import { BRAND } from "@/lib/brands";

const REVIEWS = BRAND.reviews;

export function Reviews() {
  const track = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const pos = useRef(0); // px travelled along the rail
  const target = useRef<number | null>(null); // set by the arrows: glide here, then resume
  const hold = useRef(false); // hovered, focused or being dragged
  // The page HTML carries each review once; the copies that make the loop seamless are added in the browser.
  const [loop, setLoop] = useState(false);
  useEffect(() => setLoop(true), []);

  const step = () => {
    const c = rail.current?.children;
    return c && c.length > 1 ? (c[1] as HTMLElement).offsetLeft - (c[0] as HTMLElement).offsetLeft : 360;
  };
  const go = useCallback((dir: number) => {
    const s = step();
    target.current = (Math.round((target.current ?? pos.current) / s) + dir) * s;
  }, []);

  useEffect(() => {
    const tr = track.current, rl = rail.current;
    if (!loop || !tr || !rl) return;
    const n = REVIEWS.length;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const SPEED = 38; // px per second
    let raf = 0, last = performance.now(), visible = true, drag: { x: number; p: number } | null = null;

    const loopW = () => (rl.children[n] as HTMLElement).offsetLeft - (rl.children[0] as HTMLElement).offsetLeft;
    const frame = (now: number) => {
      const dt = Math.min(now - last, 64) / 1000;
      last = now;
      const L = loopW();
      if (target.current !== null) {
        const d = target.current - pos.current;
        pos.current += d * Math.min(1, dt * 8);
        if (Math.abs(d) < 0.5) { pos.current = target.current; target.current = null; }
      } else if (!hold.current && !reduce && visible) {
        pos.current += SPEED * dt;
      }
      if (pos.current >= L) { pos.current -= L; if (target.current !== null) target.current -= L; }
      if (pos.current < 0) { pos.current += L; if (target.current !== null) target.current += L; }
      rl.style.transform = `translate3d(${-pos.current}px,0,0)`;
      const i = Math.round(pos.current / step()) % n;
      setCur((c) => (c === i ? c : i));
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(tr);

    const on = () => { hold.current = true; };
    const off = () => { if (!drag) hold.current = false; };
    const down = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      drag = { x: e.clientX, p: pos.current }; hold.current = true; target.current = null;
    };
    const move = (e: PointerEvent) => { if (drag) pos.current = drag.p - (e.clientX - drag.x); };
    const up = () => { if (drag) { drag = null; hold.current = false; } };
    tr.addEventListener("pointerenter", on);
    tr.addEventListener("pointerleave", off);
    tr.addEventListener("focusin", on);
    tr.addEventListener("focusout", off);
    tr.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      tr.removeEventListener("pointerenter", on); tr.removeEventListener("pointerleave", off);
      tr.removeEventListener("focusin", on); tr.removeEventListener("focusout", off);
      tr.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up);
    };
  }, [loop]);

  const card = (r: (typeof REVIEWS)[number], i: number, clone: boolean) => (
    <div className={`rc${!clone && i === cur ? " act" : ""}`} key={`${clone ? "c" : "o"}${i}`} aria-hidden={clone || undefined} inert={clone || undefined}>
      <span className="qm">”</span>
      <div className="st" aria-label={`${r.stars} out of 5 stars`}>{"★".repeat(r.stars)}</div>
      <q>{r.text}</q>
      <div className="who">
        <span className="av">{r.name[0]}</span>
        <div>{r.name}<small>Google review</small></div>
      </div>
    </div>
  );

  return (
    <section className="reviews" id="reviews">
      <div className="mesh"><i /><i /><i /></div>
      <div className="dotgrid" />
      <div className="sec-h rv wrap">
        <span className="tag">Reviews</span>
        <h2 className="split"><W>What Our</W> <span className="red"><W>Clients</W></span> <W>Say</W></h2>
      </div>
      <div
        className="track loop"
        id="track"
        ref={track}
        tabIndex={0}
        aria-label="Customer reviews"
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
      >
        <div className="rail" ref={rail}>
          {REVIEWS.map((r, i) => card(r, i, false))}
          {loop && REVIEWS.map((r, i) => card(r, i, true))}
        </div>
      </div>
      <div className="rnav">
        <button id="rp" aria-label="Previous review" onClick={() => go(-1)}>
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.6" strokeLinecap="round"><path d="m15 18-6-6 6-6" /></svg>
        </button>
        <div className="dots" id="dots">{REVIEWS.map((_, i) => <i key={i} className={i === cur ? "on" : ""} />)}</div>
        <button id="rn" aria-label="Next review" onClick={() => go(1)}>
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
