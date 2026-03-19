import type { GuideTag } from "@/lib/guideData";

export type InfoCardProps = {
  title: string;
  description?: string;
  href?: string;
  tags?: GuideTag[];
  tip?: string;
  className?: string;
};

function isExternalHref(href: string) {
  return /^https?:\/\//i.test(href);
}

export default function InfoCard({
  title,
  description,
  href,
  tags,
  tip,
  className,
}: InfoCardProps) {
  const card = (
    <article
      className={[
        "group relative h-full rounded-2xl border border-black/5 bg-nu-card/70 p-5 shadow-sm transition",
        "hover:-translate-y-0.5 hover:bg-nu-card hover:shadow-md",
        className ?? "",
      ].join(" ")}
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-base font-semibold tracking-tight text-nu-charcoal">
            {title}
          </h3>
        </div>

        {tags?.length ? (
          <div className="flex flex-wrap gap-2 mb-1">
            {tags.map((tag, idx) => {
              const normalized = tag.label.toLowerCase();
              const isRedTag =
                normalized.includes("cheap") ||
                normalized.includes("student deal") ||
                normalized.includes("husky dollars");

              return (
                <span
                  key={`${tag.icon}-${tag.label}-${idx}`}
                  className={[
                    "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold",
                    isRedTag
                      ? "bg-nu-red/10 text-nu-red hover:bg-nu-red/20"
                      : "bg-black/5 text-nu-charcoal/80 hover:bg-black/10",
                    "transition-colors",
                  ].join(" ")}
                >
                  <span>{tag.icon}</span>
                  <span>{tag.label}</span>
                </span>
              );
            })}
          </div>
        ) : null}

        {description ? (
          <p className="text-sm leading-relaxed text-nu-charcoal/70">
            {description}
          </p>
        ) : null}

        {tip ? (
          <p className="mt-2 w-fit rounded-xl border border-black/5 bg-nu-cream/60 px-3 py-2 text-[12px] font-semibold text-nu-charcoal/75 italic font-[cursive] shadow-sm -rotate-1">
            ✏️ Senior Says: {tip}
          </p>
        ) : null}
      </div>

      {href ? (
        <span className="pointer-events-none absolute right-4 top-4 opacity-0 transition group-hover:opacity-100">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-nu-red/10 text-nu-red">
            ↗
          </span>
        </span>
      ) : null}
    </article>
  );

  if (!href) return card;

  const external = isExternalHref(href);
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="block"
    >
      {card}
    </a>
  );
}

