"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const sections = document.querySelectorAll<HTMLElement>("[data-reveal], [data-stagger]");
      for (const section of sections) {
        if (section.getBoundingClientRect().top < innerHeight) continue;
        const items = section.hasAttribute("data-stagger") ? section.children : section;
        gsap.from(items, {
          y: 24, opacity: 0, stagger: .08, duration: .65, ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: section, start: "top 92%", once: true },
        });
      }
      const refresh = new ResizeObserver(() => ScrollTrigger.refresh());
      refresh.observe(document.body);
      return () => refresh.disconnect();
    });

    motion.add("(prefers-reduced-motion: no-preference) and (pointer: fine) and (min-width: 900px)", () => {
      const lenis = new Lenis({ anchors: true, autoRaf: true, lerp: .135 });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.to(".disc", {
        yPercent: 26, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".flock", {
        xPercent: -32, yPercent: -35, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });
      document.querySelectorAll("[data-parallax]").forEach(item => {
        gsap.fromTo(item, { yPercent: 7 }, {
          yPercent: -7, ease: "none",
          scrollTrigger: { trigger: item.parentElement, scrub: true },
        });
      });
      const events = new AbortController();
      document.querySelectorAll<HTMLElement>(".magnetic").forEach(button => {
        button.addEventListener("pointermove", event => {
          const box = button.getBoundingClientRect();
          const x = (event.clientX - box.left - box.width / 2) * .12;
          const y = (event.clientY - box.top - box.height / 2) * .2;
          button.style.transform = "translate(" + x + "px, " + y + "px)";
        }, { signal: events.signal });
        button.addEventListener("pointerleave", () => {
          button.style.transform = "";
        }, { signal: events.signal });
      });
      return () => {
        events.abort();
        lenis.destroy();
      };
    });
    return () => motion.revert();
  }, []);
  return null;
}
