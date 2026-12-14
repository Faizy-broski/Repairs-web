"use client";
import { useEffect, useRef, useState } from "react";
import { W } from "@/components/anim/Split";
import { BRAND } from "@/lib/brands";
import { ArrowUpRight } from "./Icon";
import { hasVid, openVideoModal } from "./video";

export function HowItWorks() {
  const vRef = useRef<HTMLVideoElement>(null);
  const techRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = vRef.current, t = techRef.current;
    if (!v || !t) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!hasVid(v)) return;
      if (e.isIntersecting) v.play().then(() => setPlaying(true)).catch(() => {});
      else { v.pause(); setPlaying(false); }
    }), { threshold: 0.4 });
    io.observe(t);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = vRef.current;
    if (!hasVid(v)) return openVideoModal();
    if (v!.paused) { v!.play(); setPlaying(true); } else { v!.pause(); setPlaying(false); }
  };

  return (
    <section className="how" id="how">
      <div className="wrap">
        <div className="hw1">
          <div className="rv">
            <span className="tag">How It Works</span>
            <h2 className="split"><W>From Problem to</W> <span className="red"><W>Perfect,</W></span><br /><W>Without the Hassle</W></h2>
          </div>
          <div className="cta rv">
            <h4>Need Your Device Fixed?</h4>
            <a className="btn mag" href="#contact">Get Started <ArrowUpRight /></a>
          </div>
        </div>
        <div className="hw2" id="hw2">
          <div className="wk">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div className="im"><img src="/img/work1.jpg" alt="Technician repairing a laptop" /></div>
            <h3>Professional Repair &amp; Testing</h3>
            <p>Your device is repaired using quality parts, then carefully tested to ensure performance.</p>
          </div>
          <div className="wk">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div className="im"><img src="/img/work2.jpg" alt="Inside of an open laptop" /></div>
            <h3>Diagnosis &amp; Consultation</h3>
            <p>We inspect your device and run a full diagnostic to find the real problem.</p>
          </div>
          <div className="ben">
            <h3 className="split"><W>Benefits of working with</W> <span className="blu"><W>{BRAND.short}</W></span></h3>
            <ul>
              <li>Understand the exact issue affecting your device</li>
              <li>Identify the most effective repair solution</li>
              <li>Get clear advice and transparent pricing upfront</li>
            </ul>
          </div>
          <div className={`tech${playing ? " playing" : ""}`} id="tech" ref={techRef}>
            <video id="hwv" ref={vRef} muted loop playsInline preload="metadata" poster="/img/tech.jpg">
              <source src="/video/how-it-works.mp4" type="video/mp4" />
            </video>
            <button className="play" id="hwp" aria-label="Play video" onClick={toggle}>
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
