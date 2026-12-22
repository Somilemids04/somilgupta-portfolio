import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import portrait from "@/assets/somil-portrait.webp";
import portraitSmall from "@/assets/somil-portrait-512.webp";
import { links, profile, stats } from "@/lib/site-content";

import { Counter, ExternalBracket, Marker, Reveal } from "./primitives";

function RotatingRole() {
  const roles = profile.roles;
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState((roles[0] ?? "").length);
  const [deleting, setDeleting] = useState(false);
  const [playing, setPlaying] = useState(false);

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const word = roles[index] ?? "";
    let delay = deleting ? 45 : 85;
    if (!deleting && length === word.length) delay = 1900;
    const id = setTimeout(() => {
      if (!deleting && length === word.length) setDeleting(true);
      else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % roles.length);
      } else setLength((l) => l + (deleting ? -1 : 1));
    }, delay);
    return () => clearTimeout(id);
  }, [playing, index, length, deleting, roles]);

  const word = roles[index] ?? "";
  return (
    <div className="lg:text-right">
      <p className="display-xl text-foreground/90">
        <span className="sr-only">{roles.join(", ")}</span>
        <span aria-hidden="true">
          {word.slice(0, length)}
          <span className="caret ml-1 inline-block h-[0.72em] w-[0.06em] translate-y-[0.04em] bg-signal" />
        </span>
      </p>
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        className="caption mt-3 py-1 text-muted-foreground transition-colors hover:text-foreground"
      >
        [ {playing ? "Pause roles" : "Play roles"} ]
      </button>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="hero-fog absolute inset-0" aria-hidden="true" />
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="grain pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto flex max-w-[1400px] flex-col px-5 pt-28 md:px-10 lg:block lg:h-[920px] lg:pt-0">
        <h1 className="display-xl relative z-10 lg:absolute lg:left-10 lg:top-36">
          <span className="block lg:pl-28">Hi, I'm</span>
          <span className="block">Somil</span>
          <span className="block">Gupta</span>
        </h1>

        <div className="caption relative z-10 mt-6 flex items-center gap-3 text-foreground lg:absolute lg:right-10 lg:top-[23rem] lg:mt-0">
          <Marker />
          <span>
            {profile.location}
            <br />
            Databricks Certified · 2026
          </span>
        </div>

        <div className="relative z-0 mx-auto mt-8 w-full max-w-md lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:w-[760px] lg:max-w-none lg:-translate-x-1/2">
          <img
            src={portrait}
            srcSet={`${portraitSmall} 512w, ${portrait} 1024w`}
            sizes="(min-width: 1024px) 760px, 90vw"
            width={1024}
            height={1024}
            alt="Portrait of Somil Gupta"
            fetchPriority="high"
            className="fade-bottom h-auto w-full contrast-110 grayscale"
          />
        </div>

        <div className="relative z-10 -mt-16 max-w-sm lg:absolute lg:bottom-16 lg:left-10 lg:mt-0">
          <p className="caption text-foreground">{profile.valueStatement}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/"
              hash="projects"
              className="caption bg-paper px-4 py-3 text-ink transition-colors hover:bg-foreground"
            >
              View projects
            </Link>
            <Link
              to="/"
              hash="contact"
              className="caption border border-foreground/60 px-4 py-3 text-foreground transition-colors hover:bg-paper hover:text-ink"
            >
              Contact me
            </Link>
          </div>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1">
            <ExternalBracket href={links.resume} label="Download resume" />
            <ExternalBracket href={links.github} label="GitHub" />
            <ExternalBracket href={links.linkedin} label="LinkedIn" />
            <ExternalBracket href={`mailto:${profile.email}`} label="Email" />
          </div>
        </div>

        <div className="relative z-10 mt-10 pb-12 lg:absolute lg:bottom-16 lg:right-10 lg:mt-0 lg:max-w-[46%] lg:pb-0">
          <RotatingRole />
        </div>
      </div>

      <div className="relative border-y border-border bg-background">
        <Reveal className="mx-auto max-w-[1400px] px-5 md:px-10">
          <dl className="grid grid-cols-2 lg:grid-cols-5">
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col-reverse gap-2 border-b border-border py-6 pr-4 odd:border-r odd:pl-0 even:pl-5 lg:border-b-0 lg:border-r lg:pl-6 lg:first:pl-0"
              >
                <dt className="caption text-muted-foreground">{s.label}</dt>
                <dd className="text-4xl font-medium tracking-tight text-signal md:text-5xl">
                  <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
                </dd>
              </div>
            ))}
            <div className="col-span-2 flex items-center gap-4 py-6 lg:col-span-1 lg:pl-6">
              <span className="flex size-12 shrink-0 items-center justify-center border border-foreground">
                <Marker />
              </span>
              <p className="caption text-foreground">
                Databricks Certified
                <br />
                <span className="text-muted-foreground">Data Engineer Associate</span>
              </p>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

export function Tape() {
  const words = [...profile.roles, "Databricks Certified", "Streaming data", "LLM automation"];
  const row = (
    <span className="flex shrink-0 items-center">
      {words.map((w) => (
        <span key={w} className="caption flex items-center gap-6 border-r border-ink/30 px-6 py-2.5 text-ink">
          <Marker />
          {w}
        </span>
      ))}
    </span>
  );
  return (
    <div aria-hidden="true" className="relative h-56 overflow-hidden md:h-72">
      <div className="absolute left-1/2 top-1/2 w-[130vw] -translate-x-1/2 -translate-y-1/2 -rotate-3 overflow-hidden bg-paper">
        <div className="tape-track">
          {row}
          {row}
          {row}
          {row}
        </div>
      </div>
      <div className="absolute left-1/2 top-1/2 w-[130vw] -translate-x-1/2 -translate-y-1/2 rotate-2 overflow-hidden bg-paper/85">
        <div className="tape-track-reverse">
          {row}
          {row}
          {row}
          {row}
        </div>
      </div>
    </div>
  );
}
