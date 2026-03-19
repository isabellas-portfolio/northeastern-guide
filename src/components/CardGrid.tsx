import type { ReactNode } from "react";

type CardGridProps = {
  children: ReactNode;
  className?: string;
};

export default function CardGrid({ children, className }: CardGridProps) {
  return (
    <div
      className={[
        "grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3",
        className ?? "",
      ].join(" ")}
    >
      {children}
    </div>
  );
}

