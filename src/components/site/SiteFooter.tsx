import { Link } from "@tanstack/react-router";

import { links, navItems, profile } from "@/lib/site-content";

import { ExternalBracket } from "./primitives";

export function SiteFooter() {
  return (
    <footer className="overflow-hidden border-t border-border">
      <div className="mx-auto grid max-w-[1400px] gap-8 px-5 pt-10 md:grid-cols-12 md:px-10">
        <p className="caption text-muted-foreground md:col-span-4">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <nav aria-label="Footer" className="md:col-span-4">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
            {navItems.map((item) => (
              <li key={item.hash}>
                <Link
                  to="/"
                  hash={item.hash}
                  className="caption inline-block py-1 text-foreground transition-colors hover:text-signal"
                >
                  [ {item.label} ]
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="grid content-start gap-1 md:col-span-4 md:justify-items-end">
          <ExternalBracket href={links.github} label="GitHub" />
          <ExternalBracket href={links.linkedin} label="LinkedIn" />
          <ExternalBracket href={`mailto:${profile.email}`} label="Email" />
        </div>
      </div>
      <p
        aria-hidden="true"
        className="-mb-[0.22em] mt-10 select-none whitespace-nowrap text-center font-display text-[21vw] font-semibold lowercase leading-none tracking-tighter text-foreground/10"
      >
        somil gupta
      </p>
    </footer>
  );
}
