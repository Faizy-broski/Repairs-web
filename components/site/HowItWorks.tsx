import { W } from "@/components/anim/Split";
import { BRAND } from "@/lib/brands";
import { ArrowUpRight } from "./Icon";

export function HowItWorks() {
  return (
    <section className="how" id="how">
      <div className="wrap">
        <div className="hw1">
          <div className="rv">
            <span className="tag">How It Works</span>
            <h2 className="split"><W>From Problem to</W> <span className="red"><W>Perfect,</W></span>{" "}<br /><W>Without the Hassle</W></h2>
          </div>
          <div className="cta rv">
            <h4>Need Your Device Fixed?</h4>
            <a className="btn" href="#book">Get Started <ArrowUpRight /></a>
          </div>
        </div>
        <div className="hw2" id="hw2">
          <div className="wk">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div className="im"><img src="/img/work2.jpg" alt="Inside of an open laptop" loading="lazy" decoding="async" /></div>
            <h3>Diagnosis &amp; Consultation</h3>
            <p>We inspect your device and run a full diagnostic to find the real problem.</p>
          </div>
          <div className="wk">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div className="im"><img src="/img/work1.jpg" alt="Technician repairing a laptop" loading="lazy" decoding="async" /></div>
            <h3>Professional Repair &amp; Testing</h3>
            <p>Your device is repaired using quality parts, then carefully tested to ensure performance.</p>
          </div>
          <div className="ben">
            <h3 className="split"><W>Benefits of working with</W> <span className="blu"><W>{BRAND.short}</W></span></h3>
            <ul>
              <li>Understand the exact issue affecting your device</li>
              <li>Identify the most effective repair solution</li>
              <li>Get clear advice and transparent pricing upfront</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
