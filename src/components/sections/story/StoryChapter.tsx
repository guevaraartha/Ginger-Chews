import { en } from "@/content/en";
import { headingId } from "@/lib/sections";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductImage } from "@/components/product/ProductImage";
import {
  SceneCommitment,
  SceneGingerExperience,
  SceneInspiration,
  SceneProductPhilosophy,
} from "@/components/illustrations";
import { StoryLayer } from "./StoryLayer";
import { StoryScroll } from "./StoryScroll";
import { StoryToContact } from "./StoryToContact";

const coffee = en.gallery.views.find((v) => v.id === "coffee");

/**
 * #story (spec §4.4): beige + paper. Headline + intro, then the sticky story (lg+) or stacked
 * scene panels (<lg), then the zoom handover into #contact. Narrative only: no history, no process.
 * Scenes are rendered here on the server; `StoryLayer` (client) adds per-depth parallax inside them.
 */
export function StoryChapter() {
  const scenes = [
    <SceneInspiration key="inspiration" Layer={StoryLayer} />,
    <SceneGingerExperience key="experience" Layer={StoryLayer} />,
    <SceneProductPhilosophy key="philosophy" Layer={StoryLayer}>
      <ProductImage
        view="coffee"
        alt={coffee?.alt ?? en.common.productImageAlt}
        sizes="(min-width: 1024px) 240px, 40vw"
        className="w-full"
      />
    </SceneProductPhilosophy>,
    <SceneCommitment key="commitment" Layer={StoryLayer} />,
  ];

  return (
    <Section id="story" surface="beige" className="pb-0 md:pb-0">
      <Container>
        <SectionHeading
          id={headingId("story")}
          title={en.story.headline}
          lead={en.story.intro}
          surface="beige"
          titleClassName="lg:max-w-[52rem]"
        />
        <StoryScroll chapters={en.story.chapters} scenes={scenes} />
      </Container>
      <StoryToContact line={en.story.preview.headline} />
    </Section>
  );
}
