"use client";

import { useRef } from "react";
import { Parallax } from "@/components/motion/Parallax";
import { ScrollZoom } from "@/components/motion/ScrollZoom";
import { FloatIdle } from "@/components/motion/FloatIdle";
import { Farmer, GingerRoot, GingerSlice, PlantationHills } from "@/components/illustrations";
import { cn } from "@/lib/utils";

/**
 * Large circle visual of the About band (spec §8, ref-1 "big circle image").
 * A ginger backing disc sits offset behind a cream circle that holds the plantation scene.
 * The scene Ken-Burns 1.15 → 1 and its layers drift at different speeds (depth, not a flat picture).
 * Mobile values are scaled down inside the primitives; reduced motion renders it static.
 * Decorative: the copy beside it carries the meaning.
 */
export function AboutCircle({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div ref={ref} aria-hidden="true" className={cn("relative aspect-square w-full", className)}>
      {/* Backing disc, offset down-left like the ref's coloured circle. */}
      <Parallax target={ref} y={[24, -24]} className="absolute -left-[4%] top-[6%] aspect-square w-[92%]">
        <div className="h-full w-full rounded-full bg-ginger" />
      </Parallax>

      {/* Scene circle */}
      <div className="absolute right-0 top-0 aspect-square w-[92%] overflow-hidden rounded-full bg-cream">
        <ScrollZoom target={ref} scale={[1.15, 1]} origin="50% 75%" className="absolute inset-0">
          <Parallax target={ref} y={[-8, 8]} className="absolute left-[18%] top-[14%] w-[15%]">
            <GingerSlice className="aspect-square w-full text-ginger/70" fillClassName="text-beige/60" />
          </Parallax>
          <Parallax target={ref} y={[-20, 20]} className="absolute inset-x-0 bottom-0 h-[58%]">
            <PlantationHills className="h-full w-full text-forest" />
          </Parallax>
          <Parallax
            target={ref}
            y={[30, -30]}
            className="absolute bottom-[8%] right-[20%] aspect-[280/360] h-[60%]"
          >
            <Farmer className="h-full w-full text-charcoal/85" />
          </Parallax>
          <Parallax target={ref} y={[44, -44]} className="absolute bottom-[4%] left-[12%] w-[36%]">
            <div className="-rotate-6">
              <GingerRoot className="aspect-[240/160] w-full text-ginger" />
            </div>
          </Parallax>
        </ScrollZoom>
      </div>

      {/* One floating slice breaking the circle edge (the ref's floating packs, without drawing a pack). */}
      <div className="absolute -right-[2%] bottom-[8%] w-[16%]">
        <FloatIdle amplitude={8} rotate={6} duration={7}>
          <div className="grid aspect-square place-items-center rounded-full border border-beige bg-white p-[14%]">
            <GingerSlice className="aspect-square w-full text-ginger" />
          </div>
        </FloatIdle>
      </div>
    </div>
  );
}
