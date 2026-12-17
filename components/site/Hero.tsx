import { Fragment, type CSSProperties } from "react";
import { W } from "@/components/anim/Split";
import { BRAND } from "@/lib/brands";
import { ArrowUpRight, PhoneSvg } from "./Icon";
import { WhatsAppSvg } from "./StickyContact";

const CARD_IMG = ["/img/card-unlock.jpg", "/img/card-repair.jpg", "/img/card-deals.jpg"];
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
            <div className="hcta ha">
              <a className="hbtn call" href={BRAND.phoneHref}><PhoneSvg /><span><b>Call Now</b><small>{BRAND.phone}</small></span></a>
              {BRAND.whatsapp && (
                <a className="hbtn wa" href={BRAND.whatsapp} target="_blank" rel="noopener noreferrer"><WhatsAppSvg /><span><b>WhatsApp</b><small>Chat for a quick quote</small></span></a>
              )}
            </div>
            {BRAND.stats.hero.length > 0 && (
              <div className="hstats ha">
                {BRAND.stats.hero.map(([n, suffix, label], i) => (
                  <Fragment key={label}>
                    {i > 0 && <i />}
                    <div><b><span data-count={n}>{n}</span>{suffix}</b><small>{label}</small></div>
                  </Fragment>
                ))}
              </div>
            )}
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
          {BRAND.heroCards.map((c, i) => {
            const [a, red, b] = c.title;
            return (
              <div className={`card${i === 1 ? " mid" : ""}`} style={bg(CARD_IMG[i])} key={c.tag}>
                <span className="tag">{c.tag}</span>
                <h3 className="split">
                  <W>{a}</W>
                  {i === 1 ? <br /> : " "}
                  <span className="red"><W>{red}</W></span>
                  {b ? <> <W>{b}</W></> : null}
                </h3>
                <p>{c.text}</p>
                <a className="btn" href="#book" data-service={c.service}>Book Now <ArrowUpRight /></a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
