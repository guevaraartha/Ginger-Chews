import Image from "next/image";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Brand mark: the logo from `site.logo` when the client provides one (height 36),
 * otherwise the Cormorant text wordmark from `site.brandName` (spec §3.1).
 * Decorative inside a labelled link; pass `size="lg"` for the footer (32px).
 */
export function Wordmark({ size = "md", tone = "dark", className }: {
  size?: "md" | "lg";
  /** "dark" = charcoal text (light surfaces), "light" = cream text (footer). */
  tone?: "dark" | "light";
  className?: string;
}) {
  if (site.logo) {
    return (
      <Image
        src={site.logo.src}
        alt=""
        width={site.logo.width}
        height={site.logo.height}
        className={cn(size === "lg" ? "h-14" : "h-10", "w-auto", tone === "light" && "brightness-0 invert", className)}
      />
    );
  }
  return (
    <span
      className={cn(
        "block font-display leading-none font-semibold whitespace-nowrap",
        size === "lg" ? "text-[32px]" : "text-[22px]",
        tone === "dark" ? "text-charcoal" : "text-cream",
        className,
      )}
    >
      {site.brandName}
    </span>
  );
}
