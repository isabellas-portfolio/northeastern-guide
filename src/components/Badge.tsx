import type { ReactNode } from "react";

export type BadgeTone = "red" | "neutral" | "outline";

type BadgeProps = {
  label: string;
  tone?: BadgeTone;
  className?: string;
  icon?: ReactNode;
};

const toneStyles: Record<BadgeTone, string> = {
  red: "bg-nu-red text-white",
  neutral: "bg-nu-card text-nu-charcoal border border-black/5",
  outline: "bg-transparent border border-nu-red/60 text-nu-red",
};

export default function Badge({
  label,
  tone = "neutral",
  className,
  icon,
}: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-semibold leading-none",
        toneStyles[tone],
        className ?? "",
      ].join(" ")}
    >
      {icon}
      {label}
    </span>
  );
}

