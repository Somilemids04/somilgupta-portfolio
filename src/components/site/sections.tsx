import { Link } from "@tanstack/react-router";

import nodesArt from "@/assets/nodes.webp";
import portraitSmall from "@/assets/somil-portrait-512.webp";
import streamsArt from "@/assets/streams.webp";
import { about, autoMapper, education, experience, links, skills, tutor } from "@/lib/site-content";

import { Chip, ExternalBracket, Marker, Reveal, Rich, SectionHead } from "./primitives";

const shell = "mx-auto max-w-[1400px] px-5 md:px-10";

export function About() {
  return (
    <section id="about" className={`${shell} py-20 md:py-28`}>
      <SectionHead index="01" label="About" title="An engineer who owns the work, from first requirement to production." />
      <div className="mt-12 grid gap-10 md:grid-cols-12 md:gap-8">
        <Reveal className="md:col-span-4">
          <div className="relative w-full max-w-xs border border-signal/50 bg-card">
            <img
              src={portraitSmall}
              width={512}
              height={512}
              loading="lazy"
              alt="Portrait of Somil Gupta"
              className="h-auto w-full contrast-110 grayscale"
            />
            {["-left-1 -top-1", "-right-1 -top-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((pos) => (
              <span key={pos} aria-hidden="true" className={`absolute size-2 bg-foreground ${pos}`} />
            ))}
          </div>
          <dl className="mt-8 max-w-xs">
            {about.facts.map((f) => (
              <div key={f.label} className="border-t border-border py-3 last:border-b">
                <dt className="caption text-muted-foreground">{f.label}</dt>
                <dd className="mt-1 text-sm">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <div className="md:col-span-8">
          <Reveal className="max-w-2xl space-y-5 text-lg leading-relaxed text-foreground/90">
            {about.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <ul className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-3">
            {about.workingStyle.map((w, i) => (
              <li key={w.title} className="bg-background">
                <Reveal delay={i * 90} className="h-full p-6 transition-colors duration-300 hover:bg-card">
                  <p className="caption text-muted-foreground">0{i + 1}</p>
                  <h3 className="mt-6 text-lg font-medium uppercase leading-tight tracking-tight">{w.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{w.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className={`${shell} py-20 md:py-28`}>
      <SectionHead index="02" label="Experience" title="Streaming data and LLM automation for enterprise healthcare." />
      <div className="mt-12 grid gap-8 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <div className="border-l border-foreground pl-5">
            <span aria-hidden="true" className="-ml-[1.6rem] mb-4 block size-2.5 bg-signal" />
            <p className="caption text-muted-foreground">{experience.period}</p>
            <h3 className="mt-2 text-2xl font-medium uppercase tracking-tight">{experience.role}</h3>
            <p className="mt-1 text-muted-foreground">{experience.company}</p>
          </div>
        </Reveal>
        <div className="space-y-12 md:col-span-8">
          {experience.groups.map((g) => (
            <div key={g.title}>
              <Reveal>
                <h4 className="caption flex items-center gap-3 text-foreground">
                  <Marker />
                  {g.title}
                </h4>
              </Reveal>
              <ol className="mt-4">
                {g.items.map((item, i) => (
                  <li key={item} className="border-t border-border last:border-b">
                    <Reveal
                      delay={i * 60}
                      className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-2 py-4 text-[0.95rem] leading-relaxed"
                    >
                      <span className="caption pt-1 text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                      <p className="text-foreground/90">
                        <Rich text={item} />
                      </p>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className={`${shell} py-20 md:py-28`}>
      <SectionHead index="03" label="Skills" title="The tools behind the pipelines." />
      <div className="mt-12">
        {skills.map((s, i) => (
          <Reveal
            key={s.group}
            delay={i * 60}
            className="grid gap-4 border-t border-border py-6 last:border-b md:grid-cols-12 md:gap-8"
          >
            <h3 className="text-lg font-medium uppercase tracking-tight md:col-span-4">{s.group}</h3>
            <ul className="flex flex-wrap gap-2 md:col-span-8">
              {s.items.map((item) => (
                <li key={item}>
                  <Chip>{item}</Chip>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function StatusBadge({ label, live }: { label: string; live?: boolean }) {
  return (
    <span className="caption inline-flex items-center gap-2 bg-paper px-2.5 py-1 text-ink">
      <span className={`size-1.5 bg-ink ${live ? "pulse-dot" : ""}`} aria-hidden="true" />
      {label}
    </span>
  );
}

export function Projects() {
  return (
    <section id="projects" className={`${shell} py-20 md:py-28`}>
      <SectionHead index="04" label="Projects" title="Selected work." />

      <Reveal className="mt-12">
        <article className="group grid border border-border transition-transform duration-300 hover:-translate-y-1 lg:grid-cols-2">
          <div className="relative min-h-64 overflow-hidden border-b border-border lg:border-b-0 lg:border-r">
            <img
              src={streamsArt}
              alt=""
              width={1200}
              height={900}
              loading="lazy"
              className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute left-4 top-4">
              <StatusBadge label={autoMapper.status} />
            </div>
          </div>
          <div className="p-6 md:p-10">
            <p className="caption text-muted-foreground">{autoMapper.kind}</p>
            <h3 className="display-lg mt-3">{autoMapper.title}</h3>
            <ul className="mt-6 space-y-3 text-[0.95rem] leading-relaxed text-foreground/90">
              {autoMapper.points.map((p) => (
                <li key={p} className="grid grid-cols-[1rem_minmax(0,1fr)] gap-2">
                  <span aria-hidden="true" className="mt-2.5 size-1 bg-foreground" />
                  <span>
                    <Rich text={p} />
                  </span>
                </li>
              ))}
            </ul>
            <ol aria-label="How it works" className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-2">
              {autoMapper.flow.map((step, i) => (
                <li key={step} className="caption flex items-center gap-3 bg-background p-3">
                  <span className="text-signal">{String(i + 1).padStart(2, "0")}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <ul className="mt-6 flex flex-wrap gap-2">
              {autoMapper.stack.map((s) => (
                <li key={s}>
                  <Chip>{s}</Chip>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-x-5">
              <ExternalBracket href={autoMapper.github} label="GitHub" />
              <ExternalBracket href={autoMapper.demo} label="Demo" />
            </div>
          </div>
        </article>
      </Reveal>

      <Reveal className="mt-8">
        <article className="group grid border border-border transition-transform duration-300 hover:-translate-y-1 lg:grid-cols-2">
          <div className="p-6 md:p-10 lg:order-1">
            <p className="caption text-muted-foreground">{tutor.kind}</p>
            <h3 className="display-lg mt-3">{tutor.title}</h3>
            <p className="caption mt-2 text-muted-foreground">{tutor.subtitle}</p>
            <p className="mt-6 max-w-xl text-[0.95rem] leading-relaxed text-foreground/90">{tutor.summary}</p>
            <dl className="mt-8 grid grid-cols-2 gap-px border border-border bg-border">
              {tutor.highlights.map((h) => (
                <div key={h.label} className="flex flex-col-reverse gap-1 bg-background p-4">
                  <dt className="caption text-muted-foreground">{h.label}</dt>
                  <dd className="text-3xl font-medium tracking-tight text-signal">{h.value}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-6 flex flex-wrap gap-2">
              {tutor.stack.map((s) => (
                <li key={s}>
                  <Chip>{s}</Chip>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link
                to="/projects/spanish-tutor"
                className="caption bg-paper px-4 py-3 text-ink transition-colors hover:bg-foreground"
              >
                Read the case study
              </Link>
              <ExternalBracket href={tutor.github} label="GitHub" />
            </div>
          </div>
          <div className="relative min-h-64 overflow-hidden border-t border-border lg:order-2 lg:border-l lg:border-t-0">
            <img
              src={nodesArt}
              alt=""
              width={1200}
              height={900}
              loading="lazy"
              className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute left-4 top-4">
              <StatusBadge label={tutor.status} live />
            </div>
          </div>
        </article>
      </Reveal>
    </section>
  );
}

export function Education() {
  const { degree, certification } = education;
  return (
    <section id="education" className={`${shell} py-20 md:py-28`}>
      <SectionHead index="05" label="Education & certifications" title="Credentials." />
      <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-2">
        <Reveal className="bg-background p-6 md:p-10">
          <p className="caption text-muted-foreground">{degree.period}</p>
          <h3 className="mt-6 text-2xl font-medium uppercase leading-tight tracking-tight">{degree.title}</h3>
          <p className="mt-3 text-muted-foreground">{degree.place}</p>
        </Reveal>
        <Reveal delay={90} className="bg-paper p-6 text-ink md:p-10">
          <div className="flex items-start justify-between gap-4">
            <p className="caption">
              {certification.issuer} · {certification.year}
            </p>
            <span className="flex size-12 shrink-0 items-center justify-center border border-ink">
              <Marker />
            </span>
          </div>
          <h3 className="mt-6 text-2xl font-medium uppercase leading-tight tracking-tight">{certification.title}</h3>
          <p className="caption mt-6">
            {links.credential ? (
              <a href={links.credential} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                [ Verify credential ]
              </a>
            ) : (
              <span className="opacity-70">[ Verification link coming soon ]</span>
            )}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
