/**
 * Moteur d'animation des pages : révélations au scroll, texte découpé,
 * aimantation, inclinaison 3D, parallaxe.
 * Tout est (ré)initialisé à chaque `astro:page-load` et nettoyé avant le swap.
 */

const finePointer = () =>
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;
export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type Cleanup = () => void;
let cleanups: Cleanup[] = [];

interface ParallaxItem {
  el: HTMLElement;
  frame: HTMLElement;
  k: number;
}

let parallax: ParallaxItem[] = [];
let header: HTMLElement | null = null;
let progress: HTMLElement | null = null;
let rafId = 0;

// ------------------------------------------------------------ split text
function splitWords(el: HTMLElement) {
  if (el.hasAttribute("data-split-ready")) return;
  let i = 0;
  const walk = (node: Node) => {
    for (const child of Array.from(node.childNodes)) {
      if (child.nodeType === Node.TEXT_NODE) {
        const text = child.textContent ?? "";
        if (!text.trim()) continue;
        const frag = document.createDocumentFragment();
        for (const part of text.split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) {
            frag.append(" ");
            continue;
          }
          const w = document.createElement("span");
          w.className = "w";
          const wi = document.createElement("span");
          wi.className = "wi";
          wi.style.setProperty("--i", String(i++));
          wi.textContent = part;
          w.append(wi);
          frag.append(w);
        }
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child);
      }
    }
  };
  walk(el);
  el.setAttribute("data-split-ready", "");
}

// --------------------------------------------------------------- reveals
function initReveals() {
  document.querySelectorAll<HTMLElement>("[data-split]").forEach(splitWords);

  // Contenu markdown : chaque bloc se révèle à son tour.
  document
    .querySelectorAll<HTMLElement>("[data-reveal-children] > *")
    .forEach((child) => {
      if (!child.hasAttribute("data-reveal")) {
        child.setAttribute("data-reveal", "");
      }
    });

  document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((parent) => {
    const stepMs = Number(parent.dataset.stagger) || 80;
    parent
      .querySelectorAll<HTMLElement>("[data-reveal], [data-split]")
      .forEach((child, i) => {
        if (!child.style.getPropertyValue("--d")) {
          child.style.setProperty("--d", `${i * stepMs}ms`);
        }
      });
  });

  const targets = document.querySelectorAll<HTMLElement>(
    "[data-reveal], [data-split]",
  );
  const show = (el: HTMLElement) => {
    el.classList.add("is-in");
  };

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    targets.forEach(show);
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        show(entry.target as HTMLElement);
        io.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
  );
  targets.forEach((el) => io.observe(el));
  cleanups.push(() => io.disconnect());
}

// ----------------------------------------------------------- aimantation
function initMagnetic() {
  if (!finePointer() || prefersReducedMotion()) return;
  document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
    const k = Number(el.dataset.magnetic) || 0.3;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      el.style.translate = `${(dx * k).toFixed(1)}px ${(dy * k).toFixed(1)}px`;
    };
    const leave = () => {
      el.style.translate = "";
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
  });
}

// ------------------------------------------------------------------ tilt
function initTilt() {
  if (!finePointer() || prefersReducedMotion()) return;
  document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
    let frame = 0;
    const move = (e: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const r = el.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width;
        const ny = (e.clientY - r.top) / r.height;
        el.style.setProperty("--tx", ((nx - 0.5) * 2).toFixed(3));
        el.style.setProperty("--ty", ((ny - 0.5) * 2).toFixed(3));
        el.style.setProperty("--gx", `${(nx * 100).toFixed(1)}%`);
        el.style.setProperty("--gy", `${(ny * 100).toFixed(1)}%`);
        el.classList.add("is-tilting");
      });
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      el.classList.remove("is-tilting");
      el.style.setProperty("--tx", "0");
      el.style.setProperty("--ty", "0");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
  });
}

// -------------------------------------------------------------- parallaxe
function initParallax() {
  parallax = [];
  if (prefersReducedMotion()) return;
  document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
    const frame = el.parentElement;
    if (!frame) return;
    parallax.push({ el, frame, k: Number(el.dataset.parallax) || 0.12 });
  });
}

// ---------------------------------------------------------- boucle scroll
function updateScroll() {
  rafId = 0;
  const y = window.scrollY;
  if (header) header.toggleAttribute("data-scrolled", y > 24);

  if (progress) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 40 ? Math.min(1, Math.max(0, y / max)) : 0;
    progress.style.setProperty("--p", p.toFixed(4));
    progress.toggleAttribute("data-visible", y > 320);
  }

  const vh = window.innerHeight;
  for (const item of parallax) {
    const r = item.frame.getBoundingClientRect();
    if (r.bottom < -100 || r.top > vh + 100) continue;
    const p = (r.top + r.height / 2 - vh / 2) / vh;
    item.el.style.translate = `0 ${(p * item.k * -100).toFixed(2)}%`;
  }
}

// ------------------------------------------------------------------- API
export function initMotion() {
  header = document.querySelector<HTMLElement>("[data-header]");
  progress = document.querySelector<HTMLElement>("[data-progress]");
  initReveals();
  initMagnetic();
  initTilt();
  initParallax();

  if (progress) {
    const el = progress;
    const toTop = () =>
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    el.addEventListener("click", toTop);
  }

  updateScroll();
  const schedule = () => {
    if (!rafId) rafId = requestAnimationFrame(updateScroll);
  };
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  cleanups.push(() => {
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  });
}

export function destroyMotion() {
  cancelAnimationFrame(rafId);
  for (const fn of cleanups) fn();
  cleanups = [];
  parallax = [];
  header = null;
  progress = null;
}
