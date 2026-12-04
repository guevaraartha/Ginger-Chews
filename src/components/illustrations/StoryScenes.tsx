import type { ComponentType, ReactNode } from "react";
import { Farmer } from "./Farmer";
import { GingerRoot } from "./GingerRoot";
import { GingerSlice } from "./GingerSlice";
import { LeafBranch } from "./LeafBranch";
import { PlantationHills } from "./PlantationHills";
import { RadialRings } from "./RadialRings";
import { cx } from "./shared";

/**
 * The 4 Story scenes (spec §4.4). Each scene fills its parent (the cream sticky panel or the mobile 4:3 panel):
 * give the parent a size and `relative`/`overflow-hidden` is handled here. Decorative: aria-hidden.
 *
 * Parallax hook-in without hooks: pass `Layer`, a component that receives `depth` + positioning `className`
 * and must render a block element with that className (e.g. a motion.div wrapper with useScroll/useTransform).
 * Default = plain <div>. Depths: "far" moves least, "near" most (spec §6.3 Story: farmer y [40,-40], hills y [20,-20]).
 */
export type SceneDepth = "far" | "mid" | "near";

export interface SceneLayerProps {
  depth: SceneDepth;
  className: string;
  children: ReactNode;
}

export interface StorySceneProps {
  className?: string;
  Layer?: ComponentType<SceneLayerProps>;
}

function PlainLayer({ className, children }: SceneLayerProps) {
  return <div className={className}>{children}</div>;
}

const ROOT_CLASS = "relative h-full w-full overflow-hidden";
const CENTER = "absolute inset-0 grid place-items-center";

/** 1. The Inspiration: plantation hills + farmer. */
export function SceneInspiration({ className, Layer = PlainLayer }: StorySceneProps) {
  return (
    <div aria-hidden="true" className={cx(ROOT_CLASS, className)}>
      <Layer depth="far" className="absolute inset-x-0 bottom-0 h-[58%]">
        <PlantationHills className="h-full w-full text-forest" />
      </Layer>
      <Layer depth="near" className="absolute bottom-[6%] right-[12%] aspect-[280/360] h-[64%]">
        <Farmer className="h-full w-full text-charcoal/85" />
      </Layer>
    </div>
  );
}

/** 2. The Ginger Experience: ginger root + 3 slices. */
export function SceneGingerExperience({ className, Layer = PlainLayer }: StorySceneProps) {
  return (
    <div aria-hidden="true" className={cx(ROOT_CLASS, className)}>
      <Layer depth="far" className="absolute left-[10%] top-[16%] aspect-square w-[12%]">
        <GingerSlice className="h-full w-full text-ginger" />
      </Layer>
      <Layer depth="mid" className={CENTER}>
        <div className="aspect-[240/160] w-[64%] translate-y-[6%]">
          <GingerRoot className="h-full w-full text-ginger" />
        </div>
      </Layer>
      <Layer depth="near" className="absolute right-[12%] top-[12%] aspect-square w-[18%]">
        <GingerSlice className="h-full w-full text-ginger" />
      </Layer>
      <Layer depth="near" className="absolute bottom-[12%] right-[22%] aspect-square w-[14%]">
        <GingerSlice className="h-full w-full text-ginger" />
      </Layer>
    </div>
  );
}

export interface SceneProductPhilosophyProps extends StorySceneProps {
  /** The product image (ProductImage view="three-quarter"); centred on the rings at 40% width. */
  children?: ReactNode;
}

/** 3. Our Product Philosophy: radial rings with the product image slot in the middle. */
export function SceneProductPhilosophy({ className, Layer = PlainLayer, children }: SceneProductPhilosophyProps) {
  return (
    <div aria-hidden="true" className={cx(ROOT_CLASS, className)}>
      <Layer depth="far" className={CENTER}>
        <div className="aspect-square w-[80%]">
          <RadialRings className="h-full w-full text-beige" />
        </div>
      </Layer>
      {children ? (
        <Layer depth="near" className={CENTER}>
          <div className="w-[40%]">{children}</div>
        </Layer>
      ) : null}
    </div>
  );
}

/** 4. Our Commitment: leaf branch wrapped around a ginger slice. */
export function SceneCommitment({ className, Layer = PlainLayer }: StorySceneProps) {
  return (
    <div aria-hidden="true" className={cx(ROOT_CLASS, className)}>
      <Layer depth="far" className={CENTER}>
        <div className="aspect-[320/200] w-[82%]">
          <LeafBranch className="h-full w-full text-forest" />
        </div>
      </Layer>
      <Layer depth="near" className={CENTER}>
        <div className="aspect-square w-[28%] -translate-x-[8%] translate-y-[4%]">
          <GingerSlice className="h-full w-full text-ginger" />
        </div>
      </Layer>
    </div>
  );
}

/** In story order (Inspiration, Ginger Experience, Product Philosophy, Commitment). */
export const STORY_SCENES = [
  SceneInspiration,
  SceneGingerExperience,
  SceneProductPhilosophy,
  SceneCommitment,
] as const;
