import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** The pair of small squares used as a section marker throughout the site. */
export function Marker({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("inline-flex gap-1", className)}>
      <span className="size-1.5 bg-current" />
      <span className="size-1.5 bg-current" />
    </span>
  );
}

function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, inView };
}

/** Fades its content up the first time it scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      data-in={inView}
      className={cn("reveal", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/** Counts up to its value once visible; shows the final value straight away for reduced motion. */
export function Counter({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const { ref, inView } = useInView<HTMLSpanElement>();
  const [n, setN] = useState(value);
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1100);
      setN(Math.round(value * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);
  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">{`${prefix}${value}${suffix}`}</span>
      <span aria-hidden="true">{`${prefix}${n}${suffix}`}</span>
    </span>
  );
}

/** Renders text, highlighting anything wrapped in **double asterisks** as a key number. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-signal">
            {part}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="caption inline-block border border-border px-2.5 py-1.5 text-foreground transition-colors duration-200 hover:bg-paper hover:text-ink">
      {children}
    </span>
  );
}

const bracketClass =
  "caption inline-flex items-center gap-2 py-1 text-foreground transition-colors duration-200 hover:text-signal";

/** A bracketed link. With no address yet it shows as "coming soon" instead of a dead link. */
export function ExternalBracket({ href, label }: { href: string; label: string }) {
  if (!href) {
    return (
      <span className="caption inline-flex items-center gap-2 py-1 text-muted-foreground">
        [ {label} · link coming soon ]
      </span>
    );
  }
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={bracketClass}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      [ {label} ]
    </a>
  );
}

export function SectionHead({
  index,
  label,
  title,
  children,
}: {
  index: string;
  label: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <Reveal className="grid gap-6 border-t border-border pt-6 md:grid-cols-12 md:gap-8">
      <div className="caption flex items-center gap-3 text-muted-foreground md:col-span-4">
        <Marker className="text-foreground" />
        <span>
          {index} / {label}
        </span>
      </div>
      <div className="md:col-span-8">
        <h2 className="display-lg max-w-3xl text-balance">{title}</h2>
        {children}
      </div>
    </Reveal>
  );
}
