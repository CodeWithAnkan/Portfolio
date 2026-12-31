import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "@fontsource-variable/dm-sans";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "lenis/dist/lenis.css";
import "./globals.css";
import { github, linkedin } from "./links";

const title = "Ankan Chatterjee — Software Developer & AI Product Builder";
const description = "Explore Ankan Chatterjee’s software, from Kuber’s multilingual finance assistant to offline Android tools and searchable knowledge libraries.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ankanchatterjee.me"),
  title, description,
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title, description, url: "/", type: "website",
    images: [{ url: "/social.jpg", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/social.jpg"] },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ankan Chatterjee",
  url: "https://ankanchatterjee.me",
  sameAs: [github, linkedin],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        {children}
        {process.env.VERCEL && <Analytics />}
        {process.env.VERCEL && <SpeedInsights />}
      </body>
    </html>
  );
}
