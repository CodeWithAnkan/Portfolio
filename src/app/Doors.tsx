"use client";

import { useState, type CSSProperties } from "react";
import { ArrowUpRight, Braces, Orbit, Route, Shapes } from "lucide-react";

const rooms = [
  {
    name: "Software Engineering", icon: Braces, color: "91 149 240", id: "engineering",
    text: "An expense tracker needs to get the arithmetic right, even offline. I built Kuber’s financial logic around integer paise and an on-device ledger.",
    link: "See how I build",
  },
  {
    name: "Artificial Intelligence", icon: Orbit, color: "178 139 235", id: "ai",
    text: "What if you could log several purchases in a single sentence? Kuber turns a voice note into drafts you can check before saving.",
    link: "Explore AI integration",
  },
  {
    name: "Projects & Experiments", icon: Shapes, color: "109 201 158", id: "work",
    text: "A finance companion, a searchable library of bookmarks and a PDF reader. Each started with a small frustration in an everyday task.",
    link: "Explore selected work",
  },
  {
    name: "My Journey", icon: Route, color: "242 130 75", id: "journey",
    text: "From parade practice at Sainik School Purulia to studying computer science at KIIT, I’ve always liked working out how individual pieces fit together.",
    link: "Follow the timeline",
  },
];

export default function Doors() {
  const [selected, select] = useState<number | null>(null);
  const room = selected === null ? null : rooms[selected];
  return (
    <section id="doors" className="doors wrap" aria-labelledby="door-title">
      <h2 id="door-title" data-reveal>Magic happens <em>behind the doors.</em></h2>
      <div className="gallery" data-stagger>
        {rooms.map(({ name, icon: Icon, color }, index) => (
          <button className="door" key={name} style={{ "--light": color } as CSSProperties}
            aria-expanded={index === selected} aria-controls="room"
            onClick={() => select(selected === index ? null : index)}
            onPointerMove={({ currentTarget, clientX, clientY }) => {
              const bounds = currentTarget.getBoundingClientRect();
              currentTarget.style.setProperty("--x", (clientX - bounds.left) + "px");
              currentTarget.style.setProperty("--y", (clientY - bounds.top) + "px");
            }}>
            <span className="arch">
              <span className="inside"><Icon aria-hidden="true" size={42} strokeWidth={1.25} /></span>
              <span className="leaf"><span className="plate">{name}</span><span className="handle" /></span>
            </span>
          </button>
        ))}
      </div>
      <div id="room" aria-live="polite">
        {room && (
          <div className="room" key={room.id}>
            <h3>{room.name}</h3>
            <p>{room.text}</p>
            <a className="text-link" href={"#" + room.id} onClick={() => {
              const target = document.getElementById(room.id);
              if (target instanceof HTMLDetailsElement) target.open = true;
            }}>
              {room.link} <ArrowUpRight size={18} />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
