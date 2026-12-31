"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";

const milestones = [
  {
    year: 2015, title: "Sainik School Purulia",
    story: "I spent seven years here, trained cadets for Republic Day parades and helped organize a Model United Nations conference.",
  },
  {
    year: 2023, title: "KIIT University",
    story: "I began my B.Tech in Computer Science and Engineering, moving from a regimented school routine to choosing my own experiments.",
  },
  {
    year: 2024, title: "From C to React",
    story: "I worked through linked lists, trees and graphs in C, explored object-oriented programming in Java and started building web interfaces with React.",
  },
  {
    year: 2025, title: "Search and discovery",
    story: "I built CineIQ to discover movies on mobile, then Klarity to ask questions across articles and videos I’d saved.",
  },
  {
    year: 2026, title: "AI in everyday tools",
    story: "I worked on explainable career recommendations with PathForge AI and on-device document search with AeroPDF.",
  },
  {
    year: 2026, title: "Sarvam AI Year-End Hackathon",
    story: "Ayush Raj and I built Kuber’s multilingual finance assistant for the Save More Money track and released an Android test build.",
  },
];

export default function Journey() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const entries = Array.from(list.current!.children);
    const update = () => {
      const line = innerHeight * (innerWidth <= 700 ? .56 : .51);
      const index = entries.findLastIndex(entry => entry.getBoundingClientRect().top + entry.clientHeight / 2 <= line);
      setActive(Math.max(0, index));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  function goTo(index: number) {
    list.current?.children[index].scrollIntoView({
      block: "center",
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <section className="journey wrap" id="journey" aria-labelledby="timeline-title">
      <div className="year">
        <h2 id="timeline-title">My <em>journey.</em></h2>
        <div aria-hidden="true" key={milestones[active].year}>{milestones[active].year}</div>
        <div className="controls">
          <button aria-label="Previous milestone" disabled={active === 0} onClick={() => goTo(active - 1)}><ArrowUp /></button>
          <button aria-label="Next milestone" disabled={active === milestones.length - 1} onClick={() => goTo(active + 1)}><ArrowDown /></button>
        </div>
      </div>
      <ol ref={list}>
        {milestones.map(({ year, title, story }, index) => (
          <li key={title} aria-current={active === index ? "step" : undefined}>
            <time>{year}</time>
            <h3>{title}</h3>
            <p>{story}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
