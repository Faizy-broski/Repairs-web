"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { CONTACT_PREFS, DEVICE_TYPES, SERVICE_TYPES, SITE } from "@/lib/site";
import { BookingSuccess } from "./BookingSuccess";

type State =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "ok"; reference: string; name: string; email: string; emailed: boolean }
  | { kind: "error"; message: string; fields?: Record<string, string[]> };

type Device = (typeof DEVICE_TYPES)[number];

const ic = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: d }} />
);
const DEVICE_ICON: Record<Device, string> = {
  Phone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
  "Tablet / iPad": '<rect x="3.5" y="2" width="17" height="20" rx="2.5"/><path d="M11 18h2"/>',
  "Laptop / MacBook": '<rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
  PC: '<rect x="2" y="3" width="20" height="13" rx="1.5"/><path d="M8 21h8M12 16v5"/>',
  "Games Console": '<path d="M6 11h4M8 9v4M15 12h.01M18 10h.01"/><rect x="2" y="6" width="20" height="12" rx="6"/>',
  Other: '<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
};
const BRANDS: Record<Device, string[]> = {
  Phone: ["Apple", "Samsung", "Google", "OnePlus", "Xiaomi", "Huawei", "Motorola", "Other"],
  "Tablet / iPad": ["Apple", "Samsung", "Lenovo", "Amazon", "Microsoft", "Other"],
  "Laptop / MacBook": ["Apple", "HP", "Dell", "Lenovo", "Asus", "Acer", "Microsoft", "Other"],
  PC: ["Custom build", "HP", "Dell", "Lenovo", "Acer", "Other"],
  "Games Console": ["PlayStation", "Xbox", "Nintendo", "Other"],
  Other: [],
};
// "Other" device: every brand above, then "Other" to type one in
BRANDS.Other = [...new Set(Object.values(BRANDS).flat().filter((b) => b !== "Other" && b !== "Custom build")), "Other"];
// Which repairs make sense for which device, matched on the service name so it works for every brand's list.
// A service that matches no rule (screen, battery, water damage, data recovery…) is shown for every device.
const PH: Device[] = ["Phone", "Tablet / iPad"];
const DEVICE_RULES: [RegExp, Device[]][] = [
  [/^other$/i, [...DEVICE_TYPES]],
  [/laptop|macbook/i, ["Laptop / MacBook"]],
  [/\bpc\b/i, ["PC"]],
  [/console/i, ["Games Console"]],
  [/tablet & ipad repair/i, ["Tablet / iPad"]],
  [/cracked screen|back glass|camera|headphone|unlock|mobiles|covers|buy & sell/i, PH],
  [/charging port|battery|water|^screen repair$/i, [...PH, "Laptop / MacBook", "Games Console"]],
  [/data recovery/i, [...PH, "Laptop / MacBook", "PC"]],
];
const fits = (s: string, d: Device | "") => {
  if (!d || d === "Other") return true;
  const rule = DEVICE_RULES.find(([re]) => re.test(s));
  return rule ? rule[1].includes(d) : true;
};
const STEPS = ["Device", "Brand", "Issue", "Details"];
const PREF_LABEL: Record<string, string> = { "Phone call": "Call me", WhatsApp: "WhatsApp me", Email: "Email me" };
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
const STEP_OF: Record<string, number> = { deviceType: 0, brandModel: 1, serviceType: 2, issue: 2, preferredAt: 2 };

export function BookingForm({ compact = false, formId = "form" }: { compact?: boolean; formId?: string }) {
  const [state, setState] = useState<State>({ kind: "idle" });
  const [step, setStep] = useState(0);
  const [device, setDevice] = useState<Device | "">("");
  const [brand, setBrand] = useState("");
  const [otherBrand, setOtherBrand] = useState("");
  const [otherDevice, setOtherDevice] = useState("");
  const [model, setModel] = useState("");
  const [services, setServices] = useState<string[]>([]);
  const [issue, setIssue] = useState("");
  const [otherIssue, setOtherIssue] = useState("");
  const [when, setWhen] = useState("");
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [pref, setPref] = useState<string>("Phone call");
  const [showPopup, setShowPopup] = useState(false);
  const closePopup = useCallback(() => setShowPopup(false), []);
  const hp = useRef<HTMLInputElement>(null);

  // "Book Now" / "Learn More" on a service, or a ?service= link, preselects that repair and says so.
  const [picked, setPicked] = useState("");
  useEffect(() => {
    const preselect = (s: string | null | undefined) => {
      if (!s || !(SERVICE_TYPES as readonly string[]).includes(s)) return;
      setServices([s]); setPicked(s); setStep(0); setDevice("");
    };
    preselect(new URLSearchParams(location.search).get("service"));
    const onClick = (e: MouseEvent) => preselect((e.target as HTMLElement).closest<HTMLAnchorElement>("a[data-service]")?.dataset.service);
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const isOther = device === "Other";
  const repairs = services.map((s) => (s === "Other" ? otherIssue.trim() || "Other" : s));
  const brandName = brand === "Other" ? otherBrand.trim() : brand;
  // for "Other" the typed device leads, then the brand and model if given
  const brandModel = [isOther ? otherDevice.trim() : "", brandName, model.trim()].filter(Boolean).join(" ");
  const ok = [
    device !== "" && (!isOther || otherDevice.trim().length >= 2),
    brandName.length >= 2,
    services.length > 0 && (!services.includes("Other") || otherIssue.trim().length >= 2),
    first.trim().length >= 1 && /\S+@\S+\.\S+/.test(email) && phone.replace(/\D/g, "").length >= 7,
  ];
  const canGo = (i: number) => ok.slice(0, i).every(Boolean);
  const goTo = (i: number) => {
    if (!canGo(i)) return;
    setStep(i);
    if (state.kind === "error") setState({ kind: "idle" });
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (step < 3) { goTo(step + 1); return; }
    if (!ok.every(Boolean)) return;
    const name = `${first.trim()} ${last.trim()}`.trim();
    const note = issue.trim();
    // several repairs can be picked; the first is stored as the service, the full list leads the notes
    const list = services.map((s) => (s === "Other" ? `Other: ${otherIssue.trim()}` : s)).join(", ");
    const data = {
      name, email, phone, contactPref: pref,
      deviceType: device, brandModel, serviceType: services[0],
      issue: `${services.length > 1 ? `Repairs needed: ${list}` : `${list} – ${brandModel} (${device})`}${note ? `. ${note}` : ""}`,
      preferredAt: when, // raw wall-clock time; the server reads it as UK time
      hp_x7: hp.current?.value ?? "",
    };
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/bookings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        const fields = json.fields as Record<string, string[]> | undefined;
        const bad = fields && Object.keys(fields).length ? Math.min(...Object.keys(fields).map((k) => STEP_OF[k] ?? 3)) : 3;
        setStep(bad);
        setState({ kind: "error", message: json.error || `Something went wrong. Please call us on ${SITE.phone}.`, fields });
        return;
      }
      setState({ kind: "ok", reference: json.reference, name, email, emailed: json.emailed === true });
      setShowPopup(true);
      setStep(0); setDevice(""); setBrand(""); setOtherBrand(""); setOtherDevice(""); setModel(""); setServices([]); setIssue(""); setOtherIssue(""); setWhen("");
      setFirst(""); setLast(""); setEmail(""); setPhone(""); setPref("Phone call");
    } catch {
      setState({ kind: "error", message: `Network error. Please try again, or call us on ${SITE.phone}.` });
    }
  }

  const today = new Date().toISOString().slice(0, 16);
  const pick = (active: boolean) => `wz-tile${active ? " on" : ""}`;

  return (
    <form className={`form wz${compact ? " compact" : ""}`} id={formId} onSubmit={submit} noValidate>
      <div className="fhead">
        <h3>{compact ? "Get a Free Repair Quote" : "Book a Repair"}</h3>
        <p>Four quick steps. We&apos;ll get back to you with a price.</p>
        {picked && services.includes(picked) && step < 2 && (
          <p className="wz-pre" role="status"><b>{picked}</b> selected. Pick your device to continue.</p>
        )}
      </div>

      <ol className="wz-steps" aria-label="Booking steps">
        {STEPS.map((s, i) => (
          <li key={s} className={i === step ? "cur" : i < step ? "done" : ""}>
            <button type="button" onClick={() => goTo(i)} disabled={!canGo(i)} aria-current={i === step ? "step" : undefined}>
              <b>{i + 1}</b><span>{s}</span>
            </button>
          </li>
        ))}
      </ol>

      {step === 0 && (
        <fieldset className="wz-pane">
          <legend>What needs fixing?</legend>
          <div className="wz-grid">
            {DEVICE_TYPES.map((d) => (
              <button type="button" key={d} className={pick(device === d)} aria-pressed={device === d}
                onClick={() => {
                  if (device !== d) { setDevice(d); setBrand(""); setOtherBrand(""); setServices((v) => v.filter((s) => fits(s, d))); }
                  if (d !== "Other") setStep(1); // "Other" waits for the device name below
                }}>
                {ic(DEVICE_ICON[d])}<span>{d}</span>
              </button>
            ))}
          </div>
          {isOther && (
            <input value={otherDevice} onChange={(e) => setOtherDevice(e.target.value)} placeholder="Enter your device (e.g. Smartwatch, Drone)" aria-label="Device" autoFocus />
          )}
        </fieldset>
      )}

      {step === 1 && device && (
        <fieldset className="wz-pane">
          <legend>Which brand is your {(isOther ? otherDevice.trim() : device.split(" ")[0]).toLowerCase()}?</legend>
          <div className="wz-grid brands">
            {BRANDS[device].map((b) => (
              <button type="button" key={b} className={pick(brand === b)} aria-pressed={brand === b} onClick={() => setBrand(b)}>
                <span>{b}</span>
              </button>
            ))}
          </div>
          {brand === "Other" && (
            <input value={otherBrand} onChange={(e) => setOtherBrand(e.target.value)} placeholder="Type the brand" aria-label="Brand" autoFocus />
          )}
          <input value={model} onChange={(e) => setModel(e.target.value)} placeholder={isOther ? "Model, if you know it" : "Model, if you know it (e.g. iPhone 13, Galaxy S24)"} aria-label="Model (optional)" />
        </fieldset>
      )}

      {step === 2 && (
        <fieldset className="wz-pane">
          <legend>What&apos;s the problem? <small>Pick all that apply</small></legend>
          <div className="wz-grid issues">
            {SERVICE_TYPES.filter((s) => fits(s, device)).map((s) => (
              <button type="button" key={s} className={pick(services.includes(s))} aria-pressed={services.includes(s)}
                onClick={() => setServices((v) => (v.includes(s) ? v.filter((x) => x !== s) : [...v, s]))}>
                <span>{s}</span>
              </button>
            ))}
          </div>
          {services.includes("Other") && (
            <input value={otherIssue} onChange={(e) => setOtherIssue(e.target.value)} placeholder="What's the problem?" aria-label="Describe the other problem" autoFocus />
          )}
          <div className="wz-extra">
            <label className="wz-when">
              <span>Notes (optional)</span>
              <textarea value={issue} onChange={(e) => setIssue(e.target.value)} placeholder="Anything else?" />
            </label>
            <label className="wz-when">
              <span>Drop-off (optional)</span>
              <input type="datetime-local" min={today} value={when} onChange={(e) => setWhen(e.target.value)} />
            </label>
          </div>
        </fieldset>
      )}

      {step === 3 && (
        <fieldset className="wz-pane">
          <legend>Your details</legend>
          <div className="fr names">
            <input value={first} onChange={(e) => setFirst(e.target.value)} placeholder="First Name" required aria-label="First name" autoComplete="given-name" />
            <input value={last} onChange={(e) => setLast(e.target.value)} placeholder="Last Name" aria-label="Last name" autoComplete="family-name" />
          </div>
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email Address" required aria-label="Email address" autoComplete="email" />
          <div className="fr">
            <input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" placeholder="Phone Number" required aria-label="Phone number" autoComplete="tel" />
            <select value={pref} onChange={(e) => setPref(e.target.value)} aria-label="Preferred contact method">
              {CONTACT_PREFS.map((c) => <option key={c} value={c}>{PREF_LABEL[c] ?? c}</option>)}
            </select>
          </div>
          <dl className="wz-sum">
            <dt>Device</dt>
            <dd>{isOther ? cap(otherDevice.trim()) : device} · {[brandName, model.trim()].filter(Boolean).join(" ")}</dd>
            <dt>Repair</dt>
            <dd>
              {repairs.slice(0, 2).join(", ")}
              {repairs.length > 2 && <> <button type="button" className="wz-more" onClick={() => goTo(2)}>+{repairs.length - 2} more</button></>}
            </dd>
          </dl>
        </fieldset>
      )}

      {/* honeypot: hidden from people, filled by bots */}
      <div style={{ display: "none" }} aria-hidden="true">
        <input ref={hp} name="hp_x7" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      {(step > 0 || isOther) && (
        <div className="wz-nav">
          {step > 0 && <button type="button" className="wz-back" onClick={() => goTo(step - 1)}>Previous</button>}
          <button className="send" type="submit" disabled={!ok[step] || state.kind === "sending"}>
            {step < 3 ? "Next" : state.kind === "sending" ? "Sending…" : "Book My Repair"}
          </button>
        </div>
      )}

      {state.kind === "ok" && showPopup && (
        <BookingSuccess reference={state.reference} name={state.name} email={state.email} emailed={state.emailed} onClose={closePopup} />
      )}
      <p className="fmsg" role="status">
        {state.kind === "ok" && (
          <>
            Booking confirmed — reference <b>{state.reference}</b>.{" "}
            <a href={`/track?ref=${state.reference}`} style={{ textDecoration: "underline" }}>Track your repair</a>
          </>
        )}
        {state.kind === "error" && (
          <>
            {state.message}
            {state.fields && Object.values(state.fields).map((m, i) => m?.[0] && <span key={i} style={{ display: "block" }}>• {m[0]}</span>)}
          </>
        )}
      </p>
    </form>
  );
}
