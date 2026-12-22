import { createFileRoute } from "@tanstack/react-router";

import { ContactSection } from "@/components/site/ContactSection";
import { Hero, Tape } from "@/components/site/Hero";
import { About, Education, Experience, Projects, Skills } from "@/components/site/sections";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNav } from "@/components/site/SiteNav";

const description =
  "Somil Gupta is a Databricks Certified Data Engineer in Bengaluru building scalable streaming data platforms and LLM-powered automation for enterprise healthcare.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Somil Gupta | Data & AI Engineer" },
      { name: "description", content: description },
      { property: "og:title", content: "Somil Gupta | Data & AI Engineer" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main>
        <Hero />
        <About />
        <Tape />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
