import { W } from "@/components/anim/Split";
import { SERVICES, SERVICE_TRACES } from "@/lib/content";
import { ArrowRight, Icon } from "./Icon";
import { Traces } from "./Traces";

export function Services() {
  return (
    <section className="services" id="services">
      <div className="grid-bg" />
      <svg className="circuit" viewBox="0 0 1440 1100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="pg">
            <stop offset="0" stopColor="#1673e0" stopOpacity="0" />
            <stop offset=".7" stopColor="#1673e0" />
            <stop offset="1" stopColor="#e3121d" />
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
          {SERVICES.map(([h, p, i], k) => (
            <div className="sv" key={h}>
              <span className="no">0{k + 1}</span>
              <div className="ic"><Icon d={i} /></div>
              <h3>{h}</h3>
              <p>{p}</p>
              <a href="#contact" data-service={h}>Learn More <ArrowRight /></a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
