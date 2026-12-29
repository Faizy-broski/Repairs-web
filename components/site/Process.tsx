import { W } from "@/components/anim/Split";
import { STEPS } from "@/lib/content";
import { Icon } from "./Icon";

function Step({ s, n }: { s: [string, string, string]; n: number }) {
  return (
    <div className="step" style={{ gridArea: `s${n}` }}>
      <div className="num"><Icon d={s[2]} /><span className="n">{n}</span></div>
      <h3>{s[0]}</h3>
      <p>{s[1]}</p>
    </div>
  );
}

export function Process() {
  return (
    <section className="process" id="process">
      <div className="wrap">
        <div className="sec-h rv">
          <h2 className="split"><W>Smooth and Efficient Phone</W> <span className="red"><W>Solutions</W></span></h2>
          <p>Four simple steps from drop-off to a device that works like new.</p>
        </div>
        <div className="pgrid">
          {/* steps stay in 1-2-3-4 order in the page; the grid places 1 & 2 across the top, 3 & 4 across the bottom */}
          {STEPS.map((s, i) => <Step key={i} s={s} n={i + 1} />)}
          <div className="pimg" id="pimg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/exploded.jpg" alt="Smartphone taken apart into its layers" loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </section>
  );
}
