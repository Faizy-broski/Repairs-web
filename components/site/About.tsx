import { W } from "@/components/anim/Split";
import { BRAND } from "@/lib/brands";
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
            <a className="btn" href="#services">Learn more <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M12 5v14M6 13l6 6 6-6" /></svg></a>
          </div>
        </div>
        <div className="ab2">
          <div className="shop" id="shop">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={BRAND.shopImage} alt={BRAND.shopAlt} loading="lazy" decoding="async" />
            <span className="badge"><i />Visit us in {BRAND.town} · {BRAND.street}</span>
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
        {BRAND.stats.about.length > 0 && (
          <div className="astats" id="astats">
            {BRAND.stats.about.map(([n, suffix, label]) => (
              <div key={label}><b><span data-count={n}>{n}</span>{suffix.startsWith(" ") || suffix === "%" || suffix === "+" ? <em>{suffix}</em> : <>{suffix.replace("+", "")}{suffix.includes("+") && <em>+</em>}</>}</b><small>{label}</small></div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
