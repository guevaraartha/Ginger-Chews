import { HomeChapter } from "@/components/sections/home/HomeChapter";
import { AboutChapter } from "@/components/sections/about/AboutChapter";
import { ProductChapter } from "@/components/sections/product/ProductChapter";
import { StoryChapter } from "@/components/sections/story/StoryChapter";
import { ContactChapter } from "@/components/sections/contact/ContactChapter";
import { buildJsonLd, jsonLdScript } from "@/lib/seo";

/** One page, five chapters, in registry order (src/lib/sections.ts). */
export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(buildJsonLd()) }}
      />
      <HomeChapter />
      <AboutChapter />
      <ProductChapter />
      <StoryChapter />
      <ContactChapter />
    </>
  );
}
