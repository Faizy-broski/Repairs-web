"use client";
/**
 * Port of the artifact's GSAP + ScrollTrigger + Lenis script. The same tweens, timings and selectors,
 * run once after hydration. useGSAP reverts every tween/ScrollTrigger on unmount.
 */
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string) => Array.from(document.querySelectorAll<T>(s));

function hidePre() {
  const p = $("#pre");
  if (!p) return;
  p.style.transition = "opacity .5s";
  p.style.opacity = "0";
  setTimeout(() => p.classList.add("gone"), 500);
}

function counters() {
  $$("[data-count]").forEach((el) => {
    const n = +(el.dataset.count || 0);
    const o = { t: 0 };
    const inHero = el.closest(".hero");
    gsap.to(o, {
      t: n,
      duration: 2.2,
      ease: "power2.out",
      scrollTrigger: inHero ? undefined : { trigger: el, start: "top 92%" },
      onUpdate: () => { el.textContent = String(Math.round(o.t)); },
    });
  });
}

export function SiteAnimations() {
  useGSAP(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      $$("[data-count]").forEach((el) => (el.textContent = el.dataset.count || ""));
      hidePre();
      return;
    }

    /* smooth scroll */
    const lenis = new Lenis({ lerp: 0.09 });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const t = a.getAttribute("href")!;
      e.preventDefault();
      lenis.scrollTo(t === "#top" ? 0 : t, { offset: -80 });
    };
    document.addEventListener("click", onAnchor);

    const fine = matchMedia("(pointer:fine)").matches;
    const cleanups: (() => void)[] = [];
    const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement, ev: K, fn: (e: HTMLElementEventMap[K]) => void) => {
      el.addEventListener(ev, fn);
      cleanups.push(() => el.removeEventListener(ev, fn));
    };

    /* intro */
    const tl = gsap.timeline({ delay: 0.1 });
    tl.to("#pre b", { width: "100%", duration: 0.7, ease: "power2.inOut" })
      .to("#pre", { yPercent: -100, duration: 0.8, ease: "power4.inOut", onComplete: () => $("#pre")?.classList.add("gone") })
      .from("#hbg", { scale: 1.2, duration: 1.8, ease: "power3.out" }, "-=.6")
      // clearProps: otherwise GSAP leaves the desktop transform (e.g. the logo's translateX(-50%)) inline, and it sticks after resizing to mobile
      .from(".top,.nav .wrap>*", { y: -30, opacity: 0, duration: 0.8, stagger: 0.08, ease: "power3.out", clearProps: "transform,opacity" }, "-=1.5")
      .from("#htitle .w>span", { yPercent: 120, rotate: 6, duration: 1.1, stagger: 0.06, ease: "power4.out" }, "-=1.2")
      .from(".hero .lead", { y: 30, opacity: 0, filter: "blur(8px)", duration: 0.9, ease: "power3.out" }, "-=.7")
      .from(".hero .ha:not(.lead)", { y: 30, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power3.out" }, "-=.6")
      .from("#phone", { x: 160, rotate: 20, opacity: 0, duration: 1.4, ease: "power3.out" }, "-=1.4")
      .from(".pill", { scale: 0, opacity: 0, duration: 0.6, stagger: 0.12, ease: "back.out(2)" }, "-=.6")
      .from("#hcards .card", { y: 120, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out" }, "-=.8")
      .from("#hcards .card h3 .w>span", { yPercent: 120, duration: 0.8, stagger: 0.04, ease: "power4.out" }, "-=.7")
      .from("#hcards .card p,#hcards .card .tag", { y: 16, opacity: 0, duration: 0.6, stagger: 0.05 }, "-=.6")
      .add(counters, "-=1.5");

    gsap.to("#phone", { y: -18, rotate: -2, duration: 3, ease: "sine.inOut", yoyo: true, repeat: -1 });
    $$(".pill").forEach((p, i) => gsap.to(p, { y: i % 2 ? 10 : -10, duration: 2.4 + i * 0.4, ease: "sine.inOut", yoyo: true, repeat: -1 }));

    /* hero parallax */
    const H = { trigger: ".hero", start: "top top", end: "bottom top", scrub: true };
    gsap.to("#hbg", { yPercent: 30, scale: 1.08, ease: "none", scrollTrigger: H });
    gsap.to("#hgrid", { y: -160, opacity: 0.15, ease: "none", scrollTrigger: H });
    gsap.to("#pwrap", { y: -90, rotate: -6, ease: "none", scrollTrigger: H });

    if (fine) {
      const pw = $("#pwrap")!;
      const rx = gsap.quickTo(pw, "rotationY", { duration: 0.8, ease: "power3" });
      const ry = gsap.quickTo(pw, "rotationX", { duration: 0.8, ease: "power3" });
      const bx = gsap.quickTo("#hbg", "x", { duration: 1.2, ease: "power3" });
      on($(".hero")!, "pointermove", (e) => {
        const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
        rx(nx * 16); ry(-ny * 12); bx(-nx * 30);
      });
      $$(".mag").forEach((b) => {
        const qx = gsap.quickTo(b, "x", { duration: 0.5, ease: "power3" });
        const qy = gsap.quickTo(b, "y", { duration: 0.5, ease: "power3" });
        on(b, "pointermove", (e) => {
          const r = b.getBoundingClientRect();
          qx((e.clientX - r.left - r.width / 2) * 0.3);
          qy((e.clientY - r.top - r.height / 2) * 0.4);
        });
        on(b, "pointerleave", () => { qx(0); qy(0); });
      });
      /* services 3D tilt */
      $$(".sv").forEach((c) => {
        const tx = gsap.quickTo(c, "rotationY", { duration: 0.6, ease: "power3" });
        const ty = gsap.quickTo(c, "rotationX", { duration: 0.6, ease: "power3" });
        on(c, "pointermove", (e) => {
          const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
          tx(x * 14); ty(-y * 14);
          c.style.setProperty("--x", (x + 0.5) * 100 + "%");
          c.style.setProperty("--y", (y + 0.5) * 100 + "%");
        });
        on(c, "pointerleave", () => { tx(0); ty(0); });
      });
    }

    /* slide-up for every card on the site */
    const up = { y: 90, opacity: 0 };
    const done = { y: 0, opacity: 1, duration: 1.05, ease: "power3.out", stagger: 0.12, overwrite: "auto" as const };
    const cardSel = ".abox,.feat,#astats>div,.sv,.step,.wk,.ben,.tech,.fq,.ci,.urg,#map,#form,.fg>div";
    gsap.set(cardSel, up);
    ScrollTrigger.batch(cardSel, { start: "top 90%", once: true, onEnter: (b) => gsap.to(b, done) });
    gsap.fromTo(".rc", up, { ...done, stagger: 0.08, scrollTrigger: { trigger: "#track", start: "top 88%", once: true } });
    ScrollTrigger.create({
      trigger: "footer", start: "top bottom", once: true,
      onEnter: () => gsap.to(cardSel + ",.rc", { y: 0, opacity: 1, duration: 0.6, overwrite: "auto" }),
    });

    /* text reveal for every section heading */
    $$(".split").forEach((el) => {
      if (el.closest(".hero")) return;
      gsap.from(el.querySelectorAll(".w>span"), { yPercent: 120, rotate: 5, duration: 1.1, stagger: 0.05, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 88%" } });
    });
    $$(".rv").forEach((el) => {
      const kids = Array.from(el.children).filter((c) => !c.classList.contains("split"));
      gsap.from(kids, { y: 30, opacity: 0, duration: 1, stagger: 0.12, delay: 0.15, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
    });

    /* about */
    gsap.fromTo("#shop", { clipPath: "inset(18% 18% 18% 18% round 24px)" }, { clipPath: "inset(0% 0% 0% 0% round 24px)", ease: "none", scrollTrigger: { trigger: "#shop", start: "top 90%", end: "center 55%", scrub: 1 } });
    gsap.fromTo("#shop img", { yPercent: -10, scale: 1.25 }, { yPercent: 0, scale: 1, ease: "none", scrollTrigger: { trigger: "#shop", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.from(".shop .badge", { y: 30, opacity: 0, duration: 0.8, scrollTrigger: { trigger: "#shop", start: "top 60%" } });
    gsap.from(".feat svg", { scale: 0, rotate: -90, duration: 0.7, stagger: 0.15, ease: "back.out(2)", scrollTrigger: { trigger: "#feats", start: "top 80%" } });

    /* services */
    gsap.from(".sv .ic", { scale: 0, rotate: -45, duration: 0.8, stagger: 0.1, delay: 0.3, ease: "back.out(2)", scrollTrigger: { trigger: "#sgrid", start: "top 80%" } });

    /* process */
    gsap.fromTo("#pimg img", { scale: 0.7, rotate: -12, opacity: 0.2, filter: "blur(6px)" }, { scale: 1, rotate: 0, opacity: 1, filter: "blur(0px)", ease: "none", scrollTrigger: { trigger: "#pimg", start: "top 95%", end: "center 55%", scrub: 1 } });
    gsap.to("#pimg img", { y: -14, duration: 3, ease: "sine.inOut", yoyo: true, repeat: -1 });
    gsap.from(".step .num", { scale: 0, rotate: -90, duration: 0.9, stagger: 0.15, ease: "back.out(1.8)", scrollTrigger: { trigger: ".pgrid", start: "top 70%" } });

    /* how it works */
    gsap.fromTo(".wk .im", { clipPath: "inset(0 100% 0 0 round 16px)" }, { clipPath: "inset(0 0% 0 0 round 16px)", duration: 1.3, stagger: 0.2, ease: "power4.inOut", scrollTrigger: { trigger: "#hw2", start: "top 80%" } });
    gsap.fromTo("#tech", { clipPath: "inset(100% 0 0 0 round 18px)" }, { clipPath: "inset(0% 0 0 0 round 18px)", duration: 1.4, delay: 0.3, ease: "power4.inOut", scrollTrigger: { trigger: "#hw2", start: "top 80%" } });
    gsap.from(".ben li", { x: 30, opacity: 0, duration: 0.7, stagger: 0.12, delay: 0.4, scrollTrigger: { trigger: "#hw2", start: "top 80%" } });

    /* reviews + video */
    gsap.from(".rnav>*", { scale: 0, duration: 0.6, stagger: 0.1, ease: "back.out(2)", scrollTrigger: { trigger: ".rnav", start: "top 95%" } });
    gsap.fromTo("#vbox", { scale: 0.8, borderRadius: 80 }, { scale: 1, borderRadius: 28, ease: "none", scrollTrigger: { trigger: "#vbox", start: "top 95%", end: "center 60%", scrub: 1 } });
    gsap.to("#vimg", { yPercent: 12, ease: "none", scrollTrigger: { trigger: "#vbox", start: "top bottom", end: "bottom top", scrub: true } });

    /* faq */
    gsap.from(".iso g.l", { y: 120, opacity: 0, duration: 1.2, stagger: 0.15, ease: "power3.out", scrollTrigger: { trigger: ".faq", start: "top 70%" } });
    gsap.to(".iso", { y: -80, ease: "none", scrollTrigger: { trigger: ".faq", scrub: true } });

    /* contact */
    gsap.fromTo("#ellipse", { scaleX: 0.78 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".contact", start: "top bottom", end: "top 20%", scrub: 1 } });
    gsap.from(".form>*", { y: 20, opacity: 0, duration: 0.5, stagger: 0.06, delay: 0.4, scrollTrigger: { trigger: "#form", start: "top 85%" } });

    /* footer */
    gsap.from("footer li", { x: -20, opacity: 0, duration: 0.5, stagger: 0.03, delay: 0.3, scrollTrigger: { trigger: "footer", start: "top 85%" } });

    /* pause CSS decoration loops in sections that are off-screen */
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.target.toggleAttribute("data-off", !en.isIntersecting)),
      { rootMargin: "200px 0px" },
    );
    $$("main > section, footer").forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());

    /* pause GSAP idle loops (floating phone, pills, process image) while their section is off-screen */
    const idle = gsap.getTweensOf(["#phone", ".pill", "#pimg img"]).filter((t) => t.repeat() === -1);
    const idleIo = new IntersectionObserver((entries) => {
      entries.forEach((en) =>
        idle
          .filter((t) => (t.targets() as Element[]).some((el) => en.target.contains(el)))
          .forEach((t) => (en.isIntersecting ? t.resume() : t.pause())),
      );
    });
    [$("#top"), $("#pimg")?.closest("section")].forEach((el) => el && idleIo.observe(el));
    cleanups.push(() => idleIo.disconnect());

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      document.removeEventListener("click", onAnchor);
      cleanups.forEach((f) => f());
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  });

  return null;
}
