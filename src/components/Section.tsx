import type { ReactNode } from "react";
import Badge, { type BadgeTone } from "./Badge";

type SectionProps = {
  id: string;
  title: string;
  subtitle?: string;
  badge?: { label: string; tone?: BadgeTone };
  children: ReactNode;
};

export default function Section({
  id,
  title,
  subtitle,
  badge,
  children,
}: SectionProps) {
  return (
    <section id={id} className="scroll-mt-24 py-12 sm:py-16">
      <div className="mx-auto w-full max-w-6xl px-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            {badge ? (
              <div className="mb-3">
                <Badge label={badge.label} tone={badge.tone ?? "neutral"} />
              </div>
            ) : null}

            <h2 className="text-2xl font-bold tracking-tight text-nu-charcoal sm:text-3xl">
              {title}
            </h2>

            {subtitle ? (
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-nu-charcoal/70 sm:text-base">
                {subtitle}
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

