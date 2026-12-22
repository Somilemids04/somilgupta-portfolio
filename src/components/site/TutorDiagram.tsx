import { useState } from "react";

import { tutorDiagram, type DiagramNode } from "@/lib/site-content";
import { cn } from "@/lib/utils";

function Connector() {
  return <div aria-hidden="true" className="flow-line mx-auto h-8 w-px" />;
}

export function TutorDiagram() {
  const d = tutorDiagram;
  const [active, setActive] = useState<DiagramNode>(d.supervisor);

  const node = (n: DiagramNode, className?: string) => (
    <button
      key={n.id}
      type="button"
      aria-pressed={active.id === n.id}
      onClick={() => setActive(n)}
      onMouseEnter={() => setActive(n)}
      onFocus={() => setActive(n)}
      className={cn(
        "caption w-full border px-3 py-3 text-center transition-colors duration-200",
        active.id === n.id
          ? "border-signal bg-paper text-ink"
          : "border-border bg-background text-foreground hover:border-foreground",
        className,
      )}
    >
      {n.label}
    </button>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <div className="mx-auto max-w-xs">{node(d.input)}</div>
        <Connector />
        <div className="mx-auto max-w-xs">{node(d.classifier)}</div>
        <Connector />
        <div className="mx-auto max-w-xs">{node(d.supervisor)}</div>
        <Connector />
        <div className="border border-dashed border-border p-3">
          <p className="caption mb-3 text-muted-foreground">Agents</p>
          <div className="grid gap-2 sm:grid-cols-3">{d.agents.map((a) => node(a))}</div>
          <div className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
            <span aria-hidden="true" className="caption text-signal">
              ↕
            </span>
            {node(d.state)}
          </div>
        </div>
        <Connector />
        <div className="mx-auto max-w-md">{node(d.rag)}</div>
        <Connector />
        <div className="mx-auto max-w-xs">{node(d.response)}</div>
      </div>
      <div className="lg:col-span-4">
        <div aria-live="polite" className="border border-border p-6 lg:sticky lg:top-24">
          <p className="caption text-muted-foreground">Selected step</p>
          <p className="mt-4 text-xl font-medium uppercase leading-tight tracking-tight">{active.label}</p>
          <p className="mt-3 leading-relaxed text-muted-foreground">{active.text}</p>
        </div>
        <p className="caption mt-4 text-muted-foreground">Tap or hover a step to see what it does.</p>
      </div>
    </div>
  );
}
