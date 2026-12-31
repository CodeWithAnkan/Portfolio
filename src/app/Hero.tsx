"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowDownRight, ArrowUpRight, Mail, Menu, Moon, Sun, X } from "lucide-react";
import Github from "@icons-pack/react-simple-icons/icons/SiGithub";
import { email, github, linkedin } from "./links";

const roles = ["Software Developer", "AI Product Builder", "Creative Technologist"];
const pages = ["Home", "Work", "Journey", "About"];

function Role() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const timer = setInterval(() => {
      if (!reduced.matches && !document.hidden && window.scrollY < innerHeight) {
        setIndex((current) => (current + 1) % roles.length);
      }
    }, 3800);
    return () => clearInterval(timer);
  }, []);
  return (
    <span className="roles">
      <span className="sr-only">{roles.join(", ")}</span>
      <em key={index} aria-hidden="true">{roles[index]}</em>
    </span>
  );
}

function Landscape() {
  return (
    <div className="landscape" role="img" aria-label="Ankan Chatterjee holding a microphone against a rising sun and forested hills">
      <div className="disc" />
      <svg className="flock" viewBox="0 0 340 190" fill="currentColor">
        <defs>
          <path id="bird" d="M0 0Q10 0 15 5Q20 -3 31 -4Q20 0 16 9L14 9Q10 3 0 0" />
        </defs>
        <use href="#bird" transform="translate(37 104) rotate(-14) scale(.63)" />
        <use href="#bird" transform="translate(108 77) rotate(21) scale(.9)" />
        <use href="#bird" transform="translate(165 108) rotate(11) scale(.53)" />
        <use href="#bird" transform="translate(193 46) rotate(-10) scale(.72)" />
        <use href="#bird" transform="translate(237 74) rotate(25) scale(.4)" />
        <use href="#bird" transform="translate(66 145) rotate(12) scale(.43)" />
        <use href="#bird" transform="translate(290 26) rotate(5) scale(.36)" />
      </svg>
      <img className="portrait" src="/ankan.webp" alt="" fetchPriority="high" width="1048" height="1148" />
      <div className="ridge" />
    </div>
  );
}

export function Brand() {
  return (
    <a href="#home" aria-label="Ankan Chatterjee, home" className="brand">
      <img src="/favicon.svg" alt="" width="48" height="34" />
      <span>Ankan Chatterjee</span>
    </a>
  );
}

export default function Hero() {
  const [night, setNight] = useState(false);
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  return (
    <section id="home" className={night ? "hero night" : "hero"}>
      <Landscape />
      <header onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          menu.current?.focus();
        }
      }} onBlur={e => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}>
        <Brand />
        <div className="tools">
          <button className="theme icon" aria-label="Night view" aria-pressed={night}
            onClick={() => setNight(!night)}>
            {night ? <Sun /> : <Moon />}
          </button>
          <a className="pill outline" href="#contact" onClick={() => setOpen(false)}>
            Let’s talk <ArrowUpRight size={18} />
          </a>
          <button ref={menu} className="menu icon" aria-label="Navigation menu" aria-controls="navigation"
            aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="navigation" className={open ? "open" : ""} aria-label="Main">
          {pages.map(name => (
            <a key={name} href={"#" + name.toLowerCase()} onClick={() => setOpen(false)}>{name}</a>
          ))}
        </nav>
      </header>
      <div className="intro">
        <h1>Hi, I’m Ankan<span className="accent">.</span><Role /></h1>
        <p>I build AI products and local-first apps that help people make sense of their data.</p>
        <div className="actions">
          <a className="pill primary magnetic" href="#work">Explore work <ArrowDownRight size={19} /></a>
          <div className="socials">
            <a className="icon" aria-label="GitHub" href={github}><Github size={22} /></a>
            <a className="icon" aria-label="LinkedIn" href={linkedin}>
              <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="currentColor">
                <path fillRule="evenodd" d="M2 0h20q2 0 2 2v20q0 2-2 2H2q-2 0-2-2V2q0-2 2-2Zm1.6 9v11h3.5V9H3.6Zm1.75-5.6a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM9.3 9v11h3.4v-5.5c0-3.6 4.2-3.9 4.2 0V20h3.5v-6.5c0-6.3-5.6-5.3-7.7-3V9Z" />
              </svg>
            </a>
            <a className="icon" aria-label="Email" href={"mailto:" + email}><Mail size={23} strokeWidth={2.2} /></a>
          </div>
        </div>
      </div>
      <a className="scroll" href="#doors"><ArrowDown size={16} /> Scroll to explore</a>
    </section>
  );
}
