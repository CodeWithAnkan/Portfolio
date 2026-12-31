import { ArrowUp, ArrowUpRight, Plus } from "lucide-react";
import Hero, { Brand } from "./Hero";
import Doors from "./Doors";
import Projects from "./Projects";
import Motion from "./Motion";
import Journey from "./Journey";
import { aero, email, game, github, klarity, kuber, linkedin } from "./links";
import "./chapters.css";

const skills = [
  {
    title: "Mobile development", link: aero, example: "AeroPDF",
    description: "I build Android apps with Flutter and Dart. In AeroPDF, ML Kit recognizes text in scanned pages and Isar stores a searchable index on the device.",
  },
  {
    title: "AI integration", link: klarity, example: "Klarity",
    description: "I use embeddings to find relevant passages in Pinecone and pass that context to a language model through Groq. In Kuber, I connect speech, translation and chat through Sarvam AI.",
  },
  {
    title: "Backend engineering", link: kuber + "/tree/main/proxy", example: "Kuber gateway",
    description: "My Node.js and TypeScript gateway checks requests with Zod and tracks usage with Redis. The mobile app keeps the ledger and handles money calculations.",
  },
  {
    title: "Web development", link: github + "/pathforge-ai", example: "PathForge AI",
    description: "I pair React and TypeScript interfaces with APIs. For PathForge AI, I connected résumé uploads to a FastAPI service and displayed the factors behind career recommendations.",
  },
  {
    title: "Deployment & releases", link: kuber + "/releases", example: "Kuber releases",
    description: "I’ve deployed web projects on Vercel and the Kuber gateway on Render. For Android, I handle signing and publish versioned APKs through GitHub Releases.",
  },
];

function Engineering() {
  return (
    <section className="engineering wrap" id="engineering">
      <h2 data-reveal>Engineering <em>& AI.</em></h2>
      <div data-stagger>
        {skills.map(({ title, link, description, example }) => (
          <details open={title === "AI integration"} key={title} id={title === "AI integration" ? "ai" : undefined}>
            <summary>{title}<Plus /></summary>
            <p>{description}</p>
            <a className="text-link" href={link}>{example} <ArrowUpRight size={18} /></a>
          </details>
        ))}
      </div>
    </section>
  );
}

function Beyond() {
  return (
    <section id="about" className="about wrap">
      <div data-stagger>
        <h2>Beyond <em>the code.</em></h2>
        <p>I’m curious about what two people notice differently in the same moment. That question became a short mystery set on a rainy market street in West Bengal.</p>
        <p>In <i>The Last Letter</i>, you replay five minutes through four witnesses. I like that a change in perspective can turn a detail you walked past into the most important clue on the street.</p>
        <a className="text-link" href={game}>Explore the game <ArrowUpRight size={18} /></a>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer className="contact wrap" id="contact">
      <div data-stagger>
        <h2>Let’s build something<br /><em>that matters.</em></h2>
        <a className="pill magnetic" href={"mailto:" + email}>{email}<ArrowUpRight size={20} /></a>
      </div>
      <div className="bottom">
        <Brand />
        <div>
          <a href={github}>GitHub</a>
          <a href={linkedin}>LinkedIn</a>
          <a href="/resume.pdf">Résumé</a>
        </div>
        <a href="#home" className="icon" aria-label="Back to top"><ArrowUp /></a>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#work">Skip to selected work</a>
      <main>
        <Hero />
        <Doors />
        <Projects />
        <Engineering />
        <Journey />
        <Beyond />
      </main>
      <Contact />
      <Motion />
    </>
  );
}
