"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export interface OrigamiFoldProps {
  text?: string;
  className?: string;
  inkColor?: string;
  accentColor?: string;
  secondaryColor?: string;
}

const ORIGAMI_STYLES = `
@keyframes origami-fold {
  0%, 8% {
    transform: rotateY(-92deg) translateZ(0);
    opacity: 0;
    color: color-mix(in srgb, var(--origami-ink) 55%, var(--color-black, #000));
    text-shadow: none;
    filter: brightness(.55);
  }
  22% {
    transform: rotateY(8deg) translateZ(6px);
    opacity: 1;
    color: var(--origami-ink);
    text-shadow: 4px 0 10px color-mix(in srgb, var(--origami-accent) 35%, transparent);
    filter: brightness(1.08);
  }
  30%, 58% {
    transform: rotateY(0deg) translateZ(0);
    opacity: 1;
    color: var(--origami-ink);
    text-shadow: none;
    filter: brightness(1);
  }
  72% {
    transform: rotateY(-12deg) translateZ(4px);
    opacity: 1;
    color: var(--origami-accent-2);
    text-shadow: -3px 0 8px color-mix(in srgb, var(--origami-accent-2) 30%, transparent);
    filter: brightness(1.05);
  }
  86%, 100% {
    transform: rotateY(92deg) translateZ(0);
    opacity: 0;
    color: color-mix(in srgb, var(--origami-ink) 55%, var(--color-black, #000));
    text-shadow: none;
    filter: brightness(.55);
  }
}
.origami-fold { display:inline-flex; perspective:640px; transform-style:preserve-3d; color:var(--origami-ink); }
.origami-fold__letter { display:inline-block; transform-origin:left center; transform-style:preserve-3d; backface-visibility:hidden; animation:origami-fold 3.8s cubic-bezier(.4,0,.2,1) infinite; animation-delay:calc(var(--fold-index) * .11s); }
@media (prefers-reduced-motion: reduce) { .origami-fold__letter { animation:none; transform:none; opacity:1; color:var(--origami-ink); text-shadow:none; filter:none; } }
`;

export function OrigamiFold({
  text = "SHADCN",
  className,
  inkColor,
  accentColor = "var(--color-orange-400, #f97316)",
  secondaryColor = "var(--color-orange-400, #f97316)",
}: OrigamiFoldProps) {
  const style = {
    "--origami-ink": inkColor ?? "currentColor",
    "--origami-accent": accentColor,
    "--origami-accent-2": secondaryColor,
    perspective: "640px",
    color: inkColor ?? "currentColor",
    fontWeight: 500,
    letterSpacing: ".13em",
  } as CSSProperties;

  return (
    <>
      <style>{ORIGAMI_STYLES}</style>
      <span role="img" aria-label={text} className={cn("origami-fold", className)} style={style}>
        {Array.from(text).map((char, i) => (
          <span
            key={`${text}-${i}`}
            aria-hidden="true"
            className="origami-fold__letter"
            style={{ "--fold-index": i } as CSSProperties}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </span>
    </>
  );
}

const OrigamiFoldDemo = () => <OrigamiFold text="SHADCN" className="text-3xl sm:text-4xl" />;

export default OrigamiFoldDemo;
