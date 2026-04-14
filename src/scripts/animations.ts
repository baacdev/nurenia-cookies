import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isTouch = window.matchMedia("(hover: none)").matches;

if (!prefersReduced && !isTouch) {
  const lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

const ready = () => {
  if (prefersReduced) {
    gsap.set("[data-anim]", { opacity: 1, y: 0 });
    return;
  }

  // Header entrance (runs on every page)
  gsap.from(".header .logo", { opacity: 0, y: -20, duration: 0.6, ease: "power3.out" });
  gsap.from(".nav-pill .nav li", { opacity: 0, y: -10, duration: 0.4, stagger: 0.07, delay: 0.15, ease: "power3.out" });
  gsap.from(".header .actions > *", { opacity: 0, y: -10, duration: 0.4, stagger: 0.08, delay: 0.25, ease: "power3.out" });

  // Editorial hero — only on home (detect unique selector)
  const hasEditorialHero = document.querySelector(".hero .title .line");
  if (hasEditorialHero) {
    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.2 });
    heroTl
      .from(".hero .badge", { opacity: 0, y: 20, duration: 0.6 })
      .from(".hero .title .line", { opacity: 0, y: 50, duration: 0.9, stagger: 0.08 }, "-=0.3")
      .from(".hero .lead", { opacity: 0, y: 20, duration: 0.6 }, "-=0.5")
      .from(".hero .cta-group > *", { opacity: 0, y: 20, duration: 0.5, stagger: 0.1 }, "-=0.4")
      .from(".hero .proof", { opacity: 0, y: 20, duration: 0.5 }, "-=0.3")
      .from(".hero .artwork", { opacity: 0, scale: 0.7, rotate: -30, duration: 1, ease: "back.out(1.4)" }, "-=1.4")
      .from(".hero .sticker", { opacity: 0, scale: 0.3, rotate: -60, duration: 0.7, ease: "back.out(2)" }, "-=0.5")
      .from(".hero .tag-1, .hero .tag-2", { opacity: 0, scale: 0.6, y: 20, duration: 0.5, stagger: 0.12, ease: "back.out(1.6)" }, "-=0.4")
      .from(".hero .pills li", { opacity: 0, y: 20, duration: 0.5, stagger: 0.06 }, "-=0.3");

    // Sticker idle bob
    gsap.to(".hero .sticker", {
      y: -6,
      rotate: "+=3",
      duration: 2.4,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      delay: 2,
    });
  }

  // Section title reveal
  gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
    });
  });

  // Stagger grids (categories, bestsellers, testimonials)
  gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((grid) => {
    const items = Array.from(grid.querySelectorAll<HTMLElement>(":scope > *"));
    if (!items.length) return;
    gsap.set(items, { opacity: 0, y: 40, scale: 0.95 });
    ScrollTrigger.create({
      trigger: grid,
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap.to(items, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.08,
          overwrite: "auto",
          clearProps: "transform,opacity",
        });
      },
    });
  });

  // Story visual parallax + stat counter
  const storyVisual = document.querySelector<HTMLElement>(".story .visual");
  if (storyVisual) {
    gsap.to(storyVisual, {
      yPercent: -8,
      ease: "none",
      scrollTrigger: { trigger: ".story", start: "top bottom", end: "bottom top", scrub: true },
    });
  }

  const statEl = document.querySelector<HTMLElement>(".story .stat strong");
  if (statEl) {
    const raw = statEl.textContent || "0";
    const num = parseInt(raw, 10) || 0;
    const suffix = raw.replace(/\d+/g, "");
    const obj = { val: 0 };
    gsap.to(obj, {
      val: num,
      duration: 1.5,
      ease: "power2.out",
      scrollTrigger: { trigger: statEl, start: "top 85%", once: true },
      onUpdate: () => { statEl.textContent = Math.round(obj.val) + suffix; },
    });
  }

  // Newsletter card scale-in
  gsap.from(".newsletter .card", {
    opacity: 0,
    scale: 0.94,
    duration: 0.9,
    ease: "power3.out",
    scrollTrigger: { trigger: ".newsletter", start: "top 80%", once: true },
  });

  // Category card hover tilt (bestsellers + product cards already use CSS hover)
  setTimeout(() => {
    gsap.utils.toArray<HTMLElement>(".categories .card").forEach((card) => {
      const yTo = gsap.quickTo(card, "y", { duration: 0.3, ease: "power2.out" });
      const sTo = gsap.quickTo(card, "scale", { duration: 0.3, ease: "power2.out" });
      card.addEventListener("mouseenter", () => { yTo(-6); sTo(1.02); });
      card.addEventListener("mouseleave", () => { yTo(0); sTo(1); });
    });
  }, 1200);

  // Recalculate trigger positions after fonts/images/layout settle
  requestAnimationFrame(() => ScrollTrigger.refresh());
  window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
};

document.addEventListener("astro:page-load", () => {
  ScrollTrigger.getAll().forEach((t) => t.kill());
  ready();
});
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", ready);
} else {
  ready();
}
