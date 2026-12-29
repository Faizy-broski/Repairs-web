import { W } from "@/components/anim/Split";
import { BRAND } from "@/lib/brands";
import { SERVICE_TRACES } from "@/lib/content";
import { ArrowRight, Icon } from "./Icon";
import { Traces } from "./Traces";

export function Services() {
  return (
    <section className="services" id="services">
      <div className="grid-bg" />
      <svg className="circuit" viewBox="0 0 1440 1100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="pg">
            <stop offset="0" style={{ stopColor: "var(--p3)", stopOpacity: 0 }} />
            <stop offset=".7" style={{ stopColor: "var(--p3)" }} />
            <stop offset="1" style={{ stopColor: "var(--red)" }} />
          </linearGradient>
        </defs>
        <g id="traces"><Traces data={SERVICE_TRACES} delayStep={0.8} baseDur={5} /></g>
      </svg>
      <div className="glow" style={{ left: -160, top: -120 }} />
      <div className="glow" style={{ right: -200, bottom: -160, animationDelay: "-8s" }} />
      <div className="wrap" style={{ position: "relative" }}>
        <div className="sec-h rv">
          <span className="tag">Our Services</span>
          <h2 className="split"><W>Top Services for Your</W> <span className="red"><W>Mobile Needs</W></span></h2>
          <p>We offer comprehensive repair services designed to meet your needs with quality, efficiency and satisfaction.</p>
        </div>
        <div className="sgrid" id="sgrid">
          {BRAND.serviceCards.map(({ title: h, text: p, icon: i, service }, k) => (
            <div className="sv" key={h}>
              <span className="no">0{k + 1}</span>
              <div className="ic"><Icon d={i} /></div>
              <h3>{h}</h3>
              <p>{p}</p>
              <a href="#book" data-service={service ?? (BRAND.services.includes(h) ? h : undefined)} aria-label={`Get a quote for ${h}`}>Learn More <ArrowRight /></a>
            </div>
          ))}
        </div>
        <div className="also rv">
          <h3>Everything we can help with</h3>
          <ul>
            {BRAND.services.filter((x) => x !== "Other").map((x) => (
              <li key={x}><a href="#book" data-service={x} aria-label={`Get a quote for ${x}`}>{x}</a></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
