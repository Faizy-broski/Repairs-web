"use client";
import { useEffect, useState } from "react";

export function VideoModal() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const open = () => setOn(true);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOn(false);
    window.addEventListener("fcl:video-modal", open);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("fcl:video-modal", open);
      window.removeEventListener("keydown", esc);
    };
  }, []);
  return (
    <div id="vm" className={on ? "on" : ""} role="dialog" aria-modal="true" aria-label="Video" onClick={(e) => e.target === e.currentTarget && setOn(false)}>
      <div>
        <button id="vmc" aria-label="Close" onClick={() => setOn(false)}>×</button>
        <p>This video hasn&apos;t been added yet.<br /><small style={{ color: "#9aa4b5" }}>It will play here once the MP4 file is uploaded.</small></p>
      </div>
    </div>
  );
}
