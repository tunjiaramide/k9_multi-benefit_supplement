import { type ReactNode } from "react";

/** Fades content in on scroll using CSS only (see .reveal in globals.css). */
export function Reveal({
  children,
  className = "",
  as: Component = "div",
}: {
  children: ReactNode;
  /** Kept for existing callers; the CSS animation follows scroll position. */
  delay?: number;
  className?: string;
  as?: "div" | "span";
}) {
  return <Component className={`reveal ${className}`}>{children}</Component>;
}
