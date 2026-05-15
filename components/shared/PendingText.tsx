import { clsx } from "clsx";
import type { ReactNode } from "react";

type PendingTextProps = {
  value: string;
  as?: "span" | "p" | "div" | "h1" | "h2" | "h3";
  className?: string;
};

export function isPendingText(value: string) {
  return value.startsWith("[PENDING");
}

export function PendingText({
  value,
  as: Component = "span",
  className,
}: PendingTextProps) {
  return (
    <Component
      className={clsx(
        className,
        isPendingText(value) &&
          process.env.NODE_ENV === "development" &&
          "seo-pending",
      )}
    >
      {value}
    </Component>
  );
}

export function renderCopy(value: string, className?: string): ReactNode {
  return <PendingText value={value} className={className} />;
}
