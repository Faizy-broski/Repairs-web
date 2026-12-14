import type { CSSProperties } from "react";
import { W } from "@/components/anim/Split";
import { ArrowUpRight } from "./Icon";

const bg = (u: string) => ({ "--img": `url(${u})` }) as CSSProperties;

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="bg" id="hbg" />
      <div className="wrap">
        <div className="hgrid" id="hgrid">
          <div>
            <h1 id="htitle" className="split"><W>All-in-One Place for Mobile Sales and Repairs</W></h1>
            <p className="lead ha">Fast, reliable, and expert mobile repairs. From cracked screens to battery replacements, we restore your tech to factory fresh.</p>
            <a className="btn mag ha" href="#contact">Book Now <ArrowUpRight /></a>
            <div className="hstats ha">
              <div><b><span data-count="2">0</span>M+</b><small>Repairs</small></div>
              <i />
              <div><b><span data-count="590">0</span>K+</b><small>Happy Clients</small></div>
            </div>
          </div>
          <div className="pwrap" id="pwrap">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="phone" id="phone" src="/img/phone.png" alt="Smartphone with a cracked screen" />
            <span className="pill" style={{ left: "4%", top: "10%" }}>Mobile Repair</span>
            <span className="pill" style={{ left: "14%", top: "18%" }}>Laptop Repair</span>
            <span className="pill" style={{ left: "5%", top: "26%" }}>Buy &amp; Sell</span>
          </div>
        </div>
        <div className="cards" id="hcards">
          <div className="card" style={bg("/img/card-unlock.jpg")}>
            <span className="tag">#1 Unlocking Service in Town</span>
            <h3 className="split"><W>Device</W> <span className="red"><W>Unlocking</W></span></h3>
            <p>Device unlocking services at cheap prices — unlocked phones available.</p>
            <a className="btn" href="#contact">Book Now <ArrowUpRight /></a>
          </div>
          <div className="card mid" style={bg("/img/card-repair.jpg")}>
            <span className="tag">#1 Repair Service in Town</span>
            <h3 className="split"><W>Mobile &amp;</W><br /><span className="red"><W>Laptop</W></span> <W>Repair</W></h3>
            <p>Mobile repair shop in Worthing. Laptop repair available! We repair all hardware and software issues.</p>
            <a className="btn" href="#contact">Book Now <ArrowUpRight /></a>
          </div>
          <div className="card" style={bg("/img/card-deals.jpg")}>
            <span className="tag">Best Deals in Town</span>
            <h3 className="split"><W>Buy</W> <span className="red"><W>&amp;</W></span> <W>Sell</W></h3>
            <p>Buy and sell deals! Buy mobiles and gadgets at great prices.</p>
            <a className="btn" href="#contact">Book Now <ArrowUpRight /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
