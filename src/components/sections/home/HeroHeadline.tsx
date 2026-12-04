import { Fragment } from "react";
import { stagger } from "@/lib/motion";
import { delay } from "@/components/sections/home/hero-motion";

/**
 * The page's only h1, rendered on the server with a CSS word-mask reveal (`jgc-rise`):
 * each word rises out of its own overflow-hidden box from the first paint, without waiting for
 * hydration. The real text and spaces stay in the HTML for SEO and screen readers.
 */
export function HeroHeadline({ id, text, className }: { id: string; text: string; className?: string }) {
  const words = text.split(/\s+/).filter(Boolean);
  // 0.1s lead-in, 0.035s per word, spread capped at 0.9s (spec §6.2).
  const step = words.length > 1 ? Math.min(stagger.tight, 0.9 / (words.length - 1)) : 0;

  return (
    <h1 id={id} className={className}>
      {words.map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          {/* pb keeps descenders inside the mask; the matching -mb keeps the line height unchanged. */}
          <span className="-mb-[0.08em] inline-block overflow-hidden pb-[0.08em] align-top">
            <span className="jgc-rise inline-block" style={delay(0.1 + step * i)}>
              {word}
            </span>
          </span>
        </Fragment>
      ))}
    </h1>
  );
}
