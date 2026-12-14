"use client";
import { useRef, useState } from "react";
import { W } from "@/components/anim/Split";
import { FAQ, ICONS } from "@/lib/content";
import { Icon } from "./Icon";

export function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  return (
    <section className="faq" id="faq">
      <div className="aura" />
      <svg className="iso" viewBox="0 0 720 760" fill="none" style={{ stroke: "var(--iso-stroke)" }} strokeWidth="2" aria-hidden="true">
        <g className="l"><g transform="matrix(.866 .5 -.866 .5 360 420)"><rect width="200" height="380" rx="28" style={{ fill: "var(--iso1)" }} /><circle cx="160" cy="44" r="16" /><circle cx="120" cy="44" r="10" /></g></g>
        <g className="l"><g transform="matrix(.866 .5 -.866 .5 360 340)"><rect x="20" y="20" width="160" height="340" rx="18" style={{ fill: "var(--iso2)" }} /><rect x="40" y="150" width="120" height="180" rx="10" style={{ fill: "var(--iso3)" }} /><path d="M60 190h80M60 215h60" /></g></g>
        <g className="l"><g transform="matrix(.866 .5 -.866 .5 360 260)"><rect x="24" y="24" width="152" height="130" rx="12" style={{ fill: "var(--iso1)" }} /><rect x="40" y="40" width="40" height="30" rx="4" /><rect x="95" y="40" width="60" height="40" rx="4" /><rect x="40" y="90" width="50" height="45" rx="4" /><path d="M100 100h50M100 115h40M100 130h55" /><rect x="60" y="300" width="80" height="40" rx="6" style={{ fill: "var(--iso2)" }} /></g></g>
        <g className="l"><g transform="matrix(.866 .5 -.866 .5 360 180)"><rect width="200" height="380" rx="28" style={{ fill: "var(--iso2)" }} /><rect x="12" y="12" width="176" height="356" rx="20" /></g></g>
        <g className="l"><g transform="matrix(.866 .5 -.866 .5 360 100)"><rect width="200" height="380" rx="28" style={{ fill: "var(--iso1)" }} /><rect x="10" y="10" width="180" height="360" rx="22" style={{ fill: "var(--iso2)" }} /><rect x="80" y="20" width="40" height="8" rx="4" style={{ fill: "var(--iso3)" }} /></g></g>
      </svg>
      <div className="wrap">
        <div className="sec-h rv">
          <span className="tag">FAQ</span>
          <h2 className="split"><W>Frequently Asked</W> <span className="red"><W>Questions</W></span></h2>
          <p>Get answers to the most common questions about our repair services.</p>
        </div>
        <div className="fl" id="fl">
          {FAQ.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <div className={`fq${isOpen ? " open" : ""}`} key={q}>
                <button aria-expanded={isOpen} aria-controls={`fa${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                  {q}<i><Icon d={ICONS.plus} /></i>
                </button>
                <div
                  className="fa"
                  id={`fa${i}`}
                  ref={(el) => { refs.current[i] = el; }}
                  style={{ height: isOpen ? refs.current[i]?.scrollHeight ?? "auto" : 0 }}
                >
                  <p>{a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
