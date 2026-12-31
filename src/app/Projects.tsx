"use client";

import { ArrowUpRight, ArrowRight, ArrowLeft, Play } from "lucide-react";
import { useState } from "react";
import { aero, klarity, kuber } from "./links";

const screens = [
  { id: "ai", label: "Kuber AI", alt: "Kuber AI launcher with voice entry, budgeting and coaching tools" },
  { id: "analytics", label: "Analytics", alt: "Kuber’s spending ring with a monthly category breakdown" },
  { id: "home", label: "Home", alt: "Kuber home with the day’s spending, budget and record button" },
];

function Devices() {
  const [active, setActive] = useState(0);
  const step = (by: number) => setActive((active + by + screens.length) % screens.length);
  return (
    <figure className="devices">
      <div className="phones" data-parallax>
        {screens.map(({ id, alt }, index) => (
          <img key={id} className={"phone pos-" + ((index - active + screens.length) % screens.length)}
            width="780" height="1688" src={"/" + id + ".webp"} loading="lazy"
            alt={alt} aria-hidden={active !== index} />
        ))}
      </div>
      <figcaption>
        <button className="icon" aria-label="Previous Kuber screen" onClick={() => step(-1)}><ArrowLeft /></button>
        <span aria-live="polite">{screens[active].label}</span>
        <button className="icon" aria-label="Next Kuber screen" onClick={() => step(1)}><ArrowRight /></button>
      </figcaption>
    </figure>
  );
}

function ProjectLinks({ href, stack }: { href: string; stack: string }) {
  return (
    <>
      <p className="stack">{stack}</p>
      <a href={href} className="text-link">View on GitHub <ArrowUpRight size={18} /></a>
    </>
  );
}

export default function Projects() {
  const [showChat, setShowChat] = useState(true);
  return (
    <section id="work" className="wrap work" aria-labelledby="work-title">
      <h2 id="work-title" data-reveal>Selected <em>work.</em></h2>
      <article className="kuber">
        <video aria-label="Kuber product demo" controls playsInline poster="/cover.webp"
          width="1600" height="900" preload="none" src="/kuber.mp4">
          <track src="/kuber.vtt" kind="captions" srcLang="en" label="English" />
        </video>
        <div className="feature">
          <div className="copy" data-stagger>
            <h3><img src="/kuber.webp" width="230" height="77" loading="lazy" alt="Kuber" /></h3>
            <p>Say what you spent on tea and the ride home in one breath. Kuber turns it into two editable expenses. Ask how much you can still save this month, in English or ten Indian languages.</p>
            <p>For the Sarvam AI Year-End Hackathon, I built the gateway, financial logic, Sarvam integrations and localization, and handled security and releases. Ayush Raj worked on the assistant interface, voice interactions, document capture and financial analysis.</p>
            <p>The Flutter app calculates balances locally in integer paise. Its conversational AI sees a summary only after you approve it.</p>
            <ProjectLinks href={kuber} stack="Flutter · Drift / SQLite · TypeScript · Sarvam AI" />
            <details onToggle={e => {
              if (!e.currentTarget.open) e.currentTarget.querySelector("video")?.pause();
            }}>
              <summary><Play size={15} /> Play a savings lesson · 24s</summary>
              <video controls playsInline preload="none" width="1280" height="720"
                aria-label="Learn with Kuber savings lesson" src="/lesson.mp4">
                <track src="/lesson.vtt" kind="captions" srcLang="en" label="English" />
              </video>
            </details>
          </div>
          <Devices />
        </div>
      </article>
      <article className="project klarity">
        <figure>
          <img data-parallax width="1919" height="949" loading="lazy"
            src={showChat ? "/chat.webp" : "/dashboard.webp"}
            alt={showChat ? "Klarity answering a React question from saved content" : "Klarity library dashboard"} />
          <figcaption>
            <button className="text-link" onClick={() => setShowChat(!showChat)}>
              {showChat ? "See library" : "See AI chat"} <ArrowRight size={18} />
            </button>
          </figcaption>
        </figure>
        <div className="copy" data-stagger>
          <h3>Klarity</h3>
          <p>I could remember an idea from a video, but rarely the title. Klarity transcribes videos and indexes them alongside saved articles. Ask a question and the app retrieves relevant passages from your library before writing a reply.</p>
          <ProjectLinks href={klarity} stack="React · Node.js · MongoDB · Pinecone · Groq" />
        </div>
      </article>
      <article className="project aero">
        <div className="copy" data-stagger>
          <h3>AeroPDF</h3>
          <p>Searching a scanned handout should work on a train with no signal. AeroPDF reads text from scans and searches across PDFs on Android. On supported devices, Gemini Nano also summarizes documents locally.</p>
          <ProjectLinks href={aero} stack="Flutter · Isar · ML Kit · Gemini Nano" />
        </div>
        <img src="/aero.webp" alt="AeroPDF folded paper logo" loading="lazy" width="480" height="640" data-parallax />
      </article>
    </section>
  );
}
