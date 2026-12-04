import { en } from "@/content/en";
import { Container } from "@/components/ui/Container";
import { Divider } from "@/components/ui/Divider";
import { LineReveal } from "@/components/motion/LineReveal";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { FeatureIcon } from "./FeatureIcon";
import { isFeatureIconId } from "./feature-icons";

const f = en.features;
const ITEM_STAGGER = 0.1;
const ITEM_DELAY = 0.05;

/**
 * Forest feature band (spec §4.3 B, reshaped by §8 into ref-1's "Why Choose" band):
 * scalloped top + bottom, a heading row, then the four package claims in one row on desktop,
 * each an icon circle + title + one line. Icons draw on as each item arrives.
 */
export function FeatureBand() {
  return (
    <div data-surface="dark">
      <Divider variant="scallop" edge="top" background="white" />
      <div className="bg-forest py-20 text-cream lg:py-24">
        <Container>
          <div className="lg:grid lg:grid-cols-12 lg:items-end lg:gap-8">
            <LineReveal
              as="h3"
              id="product-features-heading"
              text={f.headline}
              className="text-h2 text-cream lg:col-span-7"
            />
            <Reveal as="p" delay={0.25} className="mt-5 max-w-[28rem] text-lead text-cream/80 lg:col-span-4 lg:col-start-9 lg:mt-0">
              {f.lead}
            </Reveal>
          </div>

          <Stagger
            as="ul"
            aria-label={f.headline}
            stagger={ITEM_STAGGER}
            delay={ITEM_DELAY}
            amount={0.2}
            className="mt-12 grid gap-8 border-t border-cream/20 pt-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 lg:mt-14 lg:grid-cols-4 lg:pt-12"
          >
            {f.items.map((item, i) => (
              <StaggerItem as="li" key={item.id} className="flex gap-5 sm:flex-col sm:gap-0">
                <span className="grid size-16 shrink-0 place-items-center rounded-full border border-cream/20 bg-cream/10">
                  {isFeatureIconId(item.id) ? (
                    <FeatureIcon
                      id={item.id}
                      delay={ITEM_DELAY + i * ITEM_STAGGER + 0.2}
                      className="size-8 text-cream"
                    />
                  ) : null}
                </span>
                <div className="sm:mt-6">
                  <h4 className="font-display text-h3 text-cream">{item.title}</h4>
                  <p className="mt-2 text-body text-cream/80">{item.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </div>
      <Divider variant="scallop" edge="bottom" background="cream" />
    </div>
  );
}
