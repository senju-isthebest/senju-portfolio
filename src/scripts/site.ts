import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const intro = document.querySelector<HTMLElement>("#intro");
const signatureText = document.querySelector<SVGTextElement>(".signature-name");
const signatureFlourish = document.querySelector<SVGPathElement>(".signature-flourish");
const enterButton = document.querySelector<HTMLButtonElement>("#enter-site");
const progress = document.querySelector<HTMLElement>(".intro-progress span");

function enterSite() {
  if (!intro || intro.classList.contains("is-leaving")) return;
  intro.classList.add("is-leaving");
  window.setTimeout(() => intro.remove(), 1250);
  try { sessionStorage.setItem("senju-intro-seen", "1"); } catch { /* session storage is optional */ }
}

let introTimeline: gsap.core.Timeline | undefined;
let alreadySeen = false;
try { alreadySeen = sessionStorage.getItem("senju-intro-seen") === "1"; } catch { /* ignore unavailable storage */ }

if (intro && !reduceMotion && !alreadySeen) {
  if (signatureText) {
    signatureText.style.strokeDasharray = "10000";
    signatureText.style.strokeDashoffset = "10000";
  }
  if (signatureFlourish) {
    const length = signatureFlourish.getTotalLength();
    signatureFlourish.style.strokeDasharray = String(length);
    signatureFlourish.style.strokeDashoffset = String(length);
  }
  introTimeline = gsap.timeline({ defaults: { ease: "power2.out" } });
  introTimeline
    .fromTo(".signature-kicker", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .55 })
    .to(signatureText, { strokeDashoffset: 0, duration: 2.7, ease: "power1.inOut" }, .2)
    .to(signatureText, { fill: "#ededf0", duration: .35 }, "-=.15")
    .to(signatureFlourish, { strokeDashoffset: 0, duration: .9, ease: "power2.out" }, "-=.35")
    .fromTo(".signature-caption", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .55 }, "-=.2")
    .to(progress, { width: "100%", duration: .8, ease: "power2.inOut" }, "-=.35")
    .to({}, { duration: .35 })
    .call(enterSite);
  enterButton?.addEventListener("click", () => {
    introTimeline?.progress(1);
    enterSite();
  });
} else {
  intro?.remove();
}

if (!reduceMotion) {
  gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
    ScrollTrigger.create({
      trigger: element,
      start: "top 88%",
      once: true,
      onEnter: () => element.classList.add("is-visible")
    });
  });

  gsap.to(".hero-orbit", {
    yPercent: 18,
    rotate: 10,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
  });

  gsap.to(".philosophy-mark", {
    rotate: 18,
    scale: 1.08,
    ease: "none",
    scrollTrigger: { trigger: ".philosophy", start: "top bottom", end: "bottom top", scrub: true }
  });
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
}

const languageToggle = document.querySelector<HTMLButtonElement>("#lang-toggle");
let language: "en" | "ar" = "en";
languageToggle?.addEventListener("click", () => {
  language = language === "en" ? "ar" : "en";
  document.documentElement.lang = language;
  document.body.dir = language === "ar" ? "rtl" : "ltr";
  document.querySelectorAll<HTMLElement>("[data-en], [data-ar]").forEach((element) => {
    element.hidden = !element.hasAttribute("data-" + language);
  });
  if (languageToggle) languageToggle.textContent = language === "en" ? "عربي" : "EN";
  ScrollTrigger.refresh();
});

window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
