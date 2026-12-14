"use client";
import { useRef, useState } from "react";
import { hasVid, openVideoModal } from "./video";

export function VideoSection() {
  const v = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  const play = () => {
    if (!hasVid(v.current)) return openVideoModal();
    setOn(true);
    v.current!.controls = true;
    v.current!.play().catch(() => {});
  };
  return (
    <section className="video">
      <div className="wrap">
        <div className={`vbox${on ? " on" : ""}`} id="vbox">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img id="vimg" src="/img/video.jpg" alt="Close-up of a phone circuit board" />
          <video id="exv" ref={v} playsInline preload="metadata"><source src="/video/explainer.mp4" type="video/mp4" /></video>
          <button className="vcta" id="vcta" onClick={play}>
            <b>Watch our Explainer Video</b>
            <span><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg></span>
            <small>1:03</small>
          </button>
        </div>
      </div>
    </section>
  );
}
