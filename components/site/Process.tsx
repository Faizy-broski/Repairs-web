import { W } from "@/components/anim/Split";
import { STEPS } from "@/lib/content";
import { Icon } from "./Icon";

function Step({ s, n }: { s: [string, string, string]; n: number }) {
  return (
    <div className="step" style={{ order: n }}>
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
          <div className="pcol" id="pl"><Step s={STEPS[0]} n={1} /><Step s={STEPS[2]} n={3} /></div>
          <div className="pimg" id="pimg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/exploded.jpg" alt="Smartphone taken apart into its layers" />
          </div>
          <div className="pcol" id="pr"><Step s={STEPS[1]} n={2} /><Step s={STEPS[3]} n={4} /></div>
        </div>
      </div>
    </section>
  );
}
