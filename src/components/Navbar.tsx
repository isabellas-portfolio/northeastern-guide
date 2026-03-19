"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import type { BadgeTone } from "./Badge";
import Badge from "./Badge";

export type NavbarSection = {
  id: string;
  label: string;
  badgeTone?: BadgeTone;
  badgeLabel?: string;
};

type NavbarProps = {
  sections: NavbarSection[];
};

export default function Navbar({ sections }: NavbarProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");
  const detailsRef = useRef<HTMLDetailsElement | null>(null);

  const activeLabel = useMemo(
    () => sections.find((s) => s.id === activeId)?.label ?? "",
    [activeId, sections]
  );

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean) as HTMLElement[];
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0));

        if (visible[0]?.target?.id) setActiveId(visible[0].target.id);
      },
      {
        threshold: [0.15, 0.25, 0.4, 0.6],
        rootMargin: "-20% 0px -60% 0px",
      }
    );

    for (const el of els) observer.observe(el);
    return () => observer.disconnect();
  }, [sections]);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-nu-cream/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <a href="#top" className="flex items-center gap-2 font-semibold text-nu-charcoal">
          <span className="inline-flex h-8 w-8 items-center justify-center">
            <Image
              src="/images.png"
              alt="Northeastern logo"
              width={32}
              height={32}
              className="h-8 w-8 object-contain"
              priority
            />
          </span>
          <span className="hidden sm:inline">Senior Guide</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:block">
          <ul className="flex items-center gap-4 text-sm">
            {sections.map((s) => {
              const isActive = s.id === activeId;
              return (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    aria-current={isActive ? "page" : undefined}
                    className={[
                      "rounded-full px-2 py-1 transition",
                      isActive
                        ? "bg-nu-red/10 text-nu-red"
                        : "text-nu-charcoal/80 hover:bg-black/5 hover:text-nu-charcoal",
                    ].join(" ")}
                    title={s.label}
                  >
                    {s.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile nav */}
        <details className="lg:hidden" ref={detailsRef}>
          <summary className="list-none cursor-pointer rounded-full border border-black/5 bg-nu-cream/90 px-3 py-2 text-sm font-medium text-nu-charcoal shadow-sm hover:bg-nu-cream/100">
            Menu
          </summary>
          <div className="mt-2 rounded-2xl border border-black/5 bg-nu-cream p-2 shadow-sm">
            <p className="px-3 pb-1 text-xs text-nu-charcoal/70">
              Now viewing: <span className="font-semibold text-nu-charcoal">{activeLabel}</span>
            </p>
            <ul className="flex flex-col gap-1">
              {sections.map((s) => {
                const isActive = s.id === activeId;
                return (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      onClick={() => {
                        if (detailsRef.current) detailsRef.current.open = false;
                      }}
                      className={[
                        "flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm transition",
                        isActive
                          ? "bg-nu-red/10 text-nu-red"
                          : "text-nu-charcoal/80 hover:bg-black/5 hover:text-nu-charcoal",
                      ].join(" ")}
                    >
                      <span>{s.label}</span>
                      {s.badgeLabel ? (
                        <Badge label={s.badgeLabel} tone={s.badgeTone ?? "outline"} />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </details>
      </div>
    </header>
  );
}

