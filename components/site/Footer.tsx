import { FOOTER_TRACES } from "@/lib/content";
import { SITE } from "@/lib/site";
import { MailSvg, PhoneSvg, PinSvg } from "./Icon";
import { SocialLinks } from "./Social";
import { Traces } from "./Traces";

export function Footer() {
  return (
    <footer>
      <div className="fbg" />
      <svg className="fcirc" viewBox="0 0 1440 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="pg2">
            <stop offset="0" style={{ stopColor: "var(--p3)", stopOpacity: 0 }} />
            <stop offset=".7" style={{ stopColor: "var(--p3)" }} />
            <stop offset="1" style={{ stopColor: "var(--red)" }} />
          </linearGradient>
        </defs>
        <g id="ftraces"><Traces data={FOOTER_TRACES} delayStep={0.7} baseDur={4} blink /></g>
      </svg>
      <div className="scan" />
      <div className="fglow a" />
      <div className="fglow b" />
      <div className="wrap">
        <div className="fg">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <a className="flogo" href="#top"><img src={SITE.logo} alt={SITE.short} loading="lazy" decoding="async" /></a>
            <p>{SITE.short} provides expert phone, tablet and laptop repairs in {SITE.town}, including screen repairs and battery replacements. Your devices are in perfect condition with exceptional service.</p>
            <div className="fs" id="fsoc"><SocialLinks /></div>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              {SITE.footerServices.map((s) => (
                <li key={s}><a href="#services">{s}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#process">Our Process</a></li>
              <li><a href="#reviews">Testimonials</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="/track">Track a Repair</a></li>
              <li><a href="/privacy">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact Us</h4>
            <ul className="fc">
              <li><PinSvg />{SITE.address}</li>
              <li><PhoneSvg /><a href={SITE.phoneHref}>{SITE.phone}</a></li>
              {SITE.mobile && <li><PhoneSvg /><a href={SITE.mobileHref}>{SITE.mobile}</a></li>}
              <li><MailSvg /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            </ul>
          </div>
        </div>
        <div className="fb">
          <span>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
          <div><a href="/privacy">Privacy Policy</a><a href="/terms">Terms of Service</a></div>
        </div>
      </div>
    </footer>
  );
}
