import { W } from "@/components/anim/Split";
import { FEATURES, ICONS } from "@/lib/content";
import { Icon } from "./Icon";

export function About() {
  return (
    <section className="about" id="about">
      <div className="wrap">
        <div className="ab1">
          <div className="rv">
            <span className="tag">About Us</span>
            <h2 className="split"><span className="red"><W>Restore Devices.</W></span><br /><W>Extend Lifespans with Expert Repair.</W></h2>
          </div>
          <div className="abox rv">
            <p>We help people bring their devices back to peak performance. Our expert repair solutions turn damaged, slow, or failing devices back into life.</p>
            <a className="btn mag" href="#services">Learn more <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M12 5v14M6 13l6 6 6-6" /></svg></a>
          </div>
        </div>
        <div className="ab2">
          <div className="shop" id="shop">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/shop.jpg" alt="FCL shopfront at 60 Goring Road, Worthing" />
            <span className="badge"><i />Open now in Worthing · 60 Goring Rd</span>
          </div>
          <div id="feats">
            {FEATURES.map(([h, p]) => (
              <div className="feat" key={h}>
                <Icon d={ICONS.check} />
                <div><h4>{h}</h4><p>{p}</p></div>
              </div>
            ))}
          </div>
        </div>
        <div className="astats" id="astats">
          <div><b><span data-count="2">0</span>M<em>+</em></b><small>Devices Repaired</small></div>
          <div><b><span data-count="590">0</span>K<em>+</em></b><small>Happy Customers</small></div>
          <div><b><span data-count="7">0</span><em> days</em></b><small>Open Every Week</small></div>
          <div><b><span data-count="99">0</span><em>%</em></b><small>Success Rate</small></div>
        </div>
      </div>
    </section>
  );
}
