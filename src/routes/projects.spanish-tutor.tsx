import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import nodesArt from "@/assets/nodes.webp";
import { Chip, ExternalBracket, Marker, Reveal } from "@/components/site/primitives";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNav } from "@/components/site/SiteNav";
import { TutorDiagram } from "@/components/site/TutorDiagram";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { tutor } from "@/lib/site-content";

const description =
  "Case study: an agentic AI Spanish tutor by Somil Gupta, built in 10 phases from a stateless chatbot to a supervisor-routed multi-agent system grounded with RAG.";

export const Route = createFileRoute("/projects/spanish-tutor")({
  head: () => ({
    meta: [
      { title: "Spanish Language Tutor — Agentic AI Case Study | Somil Gupta" },
      { name: "description", content: description },
      { property: "og:title", content: "Spanish Language Tutor — Agentic AI Case Study" },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CaseStudy,
});

function Block({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-border py-12 md:grid-cols-12 md:gap-8 md:py-16">
      <Reveal className="md:col-span-3">
        <h2 className="caption flex items-center gap-3 text-foreground">
          <Marker />
          {label}
        </h2>
      </Reveal>
      <Reveal delay={80} className="md:col-span-9">
        {children}
      </Reveal>
    </section>
  );
}

function CaseStudy() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main>
        <header className="relative overflow-hidden border-b border-border">
          <img
            src={nodesArt}
            alt=""
            width={1200}
            height={900}
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover opacity-45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-background via-background/60 to-background/30"
          />
          <div className="relative mx-auto max-w-[1400px] px-5 pb-12 pt-32 md:px-10 md:pb-16 md:pt-44">
            <Link
              to="/"
              hash="projects"
              className="caption inline-block py-1 text-foreground transition-colors hover:text-signal"
            >
              [ ← All projects ]
            </Link>
            <div className="mt-10">
              <p className="caption inline-flex items-center gap-2 bg-paper px-2.5 py-1 text-ink">
                <span className="pulse-dot size-1.5 bg-ink" aria-hidden="true" />
                {tutor.status}
              </p>
            </div>
            <h1 className="display-xl mt-6 max-w-5xl">{tutor.title}</h1>
            <p className="caption mt-4 text-muted-foreground">{tutor.subtitle} · Case study</p>
          </div>
        </header>

        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <Block label="Overview">
            <p className="max-w-3xl text-xl leading-relaxed text-foreground/90">{tutor.overview}</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {tutor.stack.map((s) => (
                <li key={s}>
                  <Chip>{s}</Chip>
                </li>
              ))}
            </ul>
          </Block>

          <Block label="Key highlights">
            <dl className="grid grid-cols-2 gap-px border border-border bg-border lg:grid-cols-4">
              {tutor.highlights.map((h) => (
                <div key={h.label} className="flex flex-col-reverse gap-2 bg-background p-5">
                  <dt className="caption text-muted-foreground">{h.label}</dt>
                  <dd className="text-5xl font-medium tracking-tight text-signal">{h.value}</dd>
                </div>
              ))}
            </dl>
          </Block>

          <Block label="Architecture">
            <TutorDiagram />
          </Block>

          <Block label="Evolution">
            <ol className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
              {tutor.phases.map((p) => (
                <li key={p.n} className="bg-background p-4">
                  <p className={`caption ${p.title ? "text-signal" : "text-muted-foreground"}`}>
                    Phase {String(p.n).padStart(2, "0")}
                  </p>
                  <p className={`mt-3 text-sm leading-snug ${p.title ? "" : "text-muted-foreground"}`}>
                    {p.title || "Name to be added"}
                  </p>
                </li>
              ))}
            </ol>
          </Block>

          <Block label="Feature breakdown">
            <Accordion type="single" collapsible defaultValue={tutor.features[0]?.title ?? ""}>
              {tutor.features.map((f) => (
                <AccordionItem key={f.title} value={f.title} className="border-border">
                  <AccordionTrigger className="py-5 text-lg font-medium uppercase tracking-tight hover:no-underline hover:text-signal">
                    {f.title}
                  </AccordionTrigger>
                  <AccordionContent className="max-w-2xl text-base leading-relaxed text-muted-foreground">
                    {f.text}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Block>

          <Block label="Skills demonstrated">
            <ul className="flex flex-wrap gap-2">
              {tutor.skillsShown.map((s) => (
                <li key={s}>
                  <Chip>{s}</Chip>
                </li>
              ))}
            </ul>
          </Block>

          <Block label="Links">
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <ExternalBracket href={tutor.github} label="GitHub repository" />
              <ExternalBracket href={tutor.demo} label="Demo video" />
            </div>
          </Block>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
