"use client";
import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site";
import { ArrowUpRight, MailSvg, PhoneSvg } from "./Icon";
import { SocialLinks } from "./Social";

export function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [shift, setShift] = useState("none");
  const ly = useRef(0);
  const openRef = useRef(open);
  openRef.current = open;

  useEffect(() => {
    const hs = () => {
      const y = window.scrollY;
      setSolid(y > 120);
      setShift(y > ly.current && y > 500 && !openRef.current ? "translateY(-100%)" : y > 120 ? "translateY(-44px)" : "none");
      ly.current = y;
    };
    window.addEventListener("scroll", hs, { passive: true });
    hs();
    return () => window.removeEventListener("scroll", hs);
  }, []);

  return (
    <header id="hdr" style={{ transform: shift }}>
      <div className="top">
        <div className="wrap">
          <span className="hide"><MailSvg />{SITE.email}</span>
          <a href={SITE.phoneHref} style={{ display: "flex", alignItems: "center", gap: 7 }}><PhoneSvg />{SITE.phone}</a>
          {SITE.mobile && <a className="tmob" href={SITE.mobileHref}><PhoneSvg />{SITE.mobile}</a>}
          <div className="soc" id="soc"><SocialLinks /></div>
        </div>
      </div>
      <div className={`nav${solid ? " solid" : ""}`} id="nav">
        <div className="wrap">
          <nav className={`links${open ? " open" : ""}`} id="links" onClick={() => setOpen(false)}>
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#reviews">Reviews</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="notch" href="#top" aria-label={`${SITE.short} home`}>
            <svg viewBox="0 0 280 80" preserveAspectRatio="none"><path d="M0 0H280C258 0 252 6 246 26L236 60C232 73 224 80 210 80H70C56 80 48 73 44 60L34 26C28 6 22 0 0 0Z" fill="#fff" /></svg>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={SITE.logo} alt={SITE.short} />
          </a>
          <a className="btn" href="#book">Book Now <ArrowUpRight /></a>
          <button className="burger" id="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          </button>
        </div>
      </div>
    </header>
  );
}
