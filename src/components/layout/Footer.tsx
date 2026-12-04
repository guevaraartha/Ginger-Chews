import type { ReactNode } from "react";
import { ArrowUp } from "lucide-react";
import { en } from "@/content/en";
import { mailtoHref, site, socialLinks, whatsappHref } from "@/config/site";
import { sections } from "@/lib/sections";
import { fill } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Placeholder } from "@/components/ui/Placeholder";
import { CurrentYear } from "@/components/layout/CurrentYear";
import { Wordmark } from "@/components/layout/Wordmark";

const columnHeading = "text-small font-semibold text-cream";
const footerLink =
  "text-body text-cream/80 underline-offset-6 transition-colors duration-200 hover:text-cream hover:underline";

/** One contact row: label + value, or a dark placeholder chip when the fact is missing. */
function ContactRow({ label, value, dataKey }: { label: string; value: ReactNode | null; dataKey: string }) {
  return (
    <div>
      <dt className="text-small text-cream/70">{label}</dt>
      <dd className="mt-1 text-body text-cream">
        {value ?? <Placeholder label={label} tone="dark" dataKey={dataKey} />}
      </dd>
    </div>
  );
}

/**
 * Charcoal footer (spec §4.6). Every company fact comes from `site.ts`; null facts render as
 * placeholder chips and are never links.
 */
export function Footer() {
  const buildYear = new Date().getFullYear();
  const company = site.legalName ?? site.brandName;
  // fill() leaves {year} untouched, so the live year component can sit in its place.
  const [beforeYear, afterYear = ""] = fill(en.footer.copyright, { company }).split("{year}");

  const email = mailtoHref();
  const whatsapp = whatsappHref();
  const socials = socialLinks();

  return (
    <footer data-surface="dark" className="bg-charcoal pt-24 pb-10 text-cream">
      <Container>
        <div className="grid gap-10 md:grid-cols-2 md:gap-x-8 md:gap-y-12 lg:grid-cols-12 lg:gap-8">
          <div className="md:col-span-2 lg:col-span-5">
            <a href="#home" aria-label={en.nav.a11y.logo} className="inline-flex">
              <Wordmark size="lg" tone="light" />
            </a>
            <p className="mt-4 max-w-[22rem] text-body text-cream/70">{en.footer.description}</p>
          </div>

          <nav aria-labelledby="footer-nav-heading" className="lg:col-span-2">
            <h2 id="footer-nav-heading" className={columnHeading}>
              {en.footer.headings.navigation}
            </h2>
            <ul className="mt-4 flex flex-col gap-3">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={s.href} className={footerLink}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className={columnHeading}>{en.footer.headings.contact}</h2>
            <dl className="mt-4 flex flex-col gap-4">
              <ContactRow label={en.contact.info.address} value={site.address} dataKey="company.address" />
              <ContactRow
                label={en.contact.info.email}
                dataKey="company.email"
                value={
                  email ? (
                    <a href={email} className={footerLink}>
                      {site.email}
                    </a>
                  ) : null
                }
              />
              <ContactRow
                label={en.contact.info.whatsapp}
                dataKey="company.whatsapp"
                value={
                  whatsapp ? (
                    <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={footerLink}>
                      +{site.whatsapp}
                      <span className="sr-only"> {en.common.opensInNewTab}</span>
                    </a>
                  ) : null
                }
              />
            </dl>
          </div>

          <div className="lg:col-span-2">
            <h2 className={columnHeading}>{en.footer.headings.social}</h2>
            {socials.length > 0 ? (
              <ul className="mt-4 flex flex-wrap gap-2">
                {socials.map((s) => (
                  <li key={s.network}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${fill(en.contact.info.socialLink, { network: s.name })} ${en.common.opensInNewTab}`}
                      className="inline-flex h-11 items-center rounded-full border border-cream/30 px-4 text-small text-cream transition-colors duration-200 hover:border-cream"
                    >
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-4">
                <Placeholder label={en.contact.info.social} tone="dark" dataKey="company.social" />
              </div>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse items-start gap-4 border-t border-cream/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-small text-cream/60">
            {beforeYear}
            <CurrentYear initial={buildYear} />
            {afterYear}
          </p>
          <Button
            variant="arrow"
            tone="dark"
            href="#home"
            trailingArrow={false}
            icon={<ArrowUp aria-hidden className="text-beige" />}
          >
            {en.common.backToTop}
          </Button>
        </div>
      </Container>
    </footer>
  );
}
