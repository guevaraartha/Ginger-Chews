import type { ReactNode } from "react";
import { AtSign, Mail, MapPin, MessageCircle, type LucideIcon } from "lucide-react";
import { en } from "@/content/en";
import { mailtoHref, site, socialLinks, whatsappHref } from "@/config/site";
import { cn, fill } from "@/lib/utils";
import { Placeholder } from "@/components/ui/Placeholder";

const linkClass =
  "break-words underline decoration-cream/40 decoration-1 underline-offset-4 transition-colors duration-200 hover:decoration-cream";

function Row({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[20px_1fr] gap-x-4">
      <Icon aria-hidden className="mt-0.5 size-5 text-beige" strokeWidth={1.5} />
      <dt className="text-small text-cream/80">{label}</dt>
      <dd className="col-start-2 mt-1 text-body font-semibold text-cream">{children}</dd>
    </div>
  );
}

/**
 * Contact facts from src/config/site.ts (spec §4.5 "info panel"). A null value renders a dark
 * placeholder chip and never a link; a set value becomes mailto: / wa.me / external link.
 * Server component. The caller provides the panel surface and `id="contact-info"`.
 */
export function ContactInfo({ className }: { className?: string }) {
  const info = en.contact.info;
  const email = mailtoHref();
  const whatsapp = whatsappHref();
  const social = socialLinks();

  return (
    <div className={className}>
      <h3 className="text-h3 text-cream">{info.title}</h3>
      <address className="mt-8 not-italic">
        <dl className="grid gap-6">
          <Row icon={MapPin} label={info.address}>
            {site.address ? (
              <span className="whitespace-pre-line font-medium">{site.address}</span>
            ) : (
              <Placeholder tone="dark" label={info.address} dataKey="company.address" />
            )}
          </Row>

          <Row icon={Mail} label={info.email}>
            {email && site.email ? (
              <a href={email} className={linkClass}>
                {site.email}
              </a>
            ) : (
              <Placeholder tone="dark" label={info.email} dataKey="company.email" />
            )}
          </Row>

          <Row icon={MessageCircle} label={info.whatsapp}>
            {whatsapp && site.whatsapp ? (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={linkClass}>
                +{site.whatsapp.replace(/\D/g, "")}
                <span className="sr-only"> {en.common.opensInNewTab}</span>
              </a>
            ) : (
              <Placeholder tone="dark" label={info.whatsapp} dataKey="company.whatsapp" />
            )}
          </Row>

          <Row icon={AtSign} label={info.social}>
            {social.length > 0 ? (
              <ul className="flex flex-wrap gap-2 font-medium">
                {social.map((s) => (
                  <li key={s.network}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${fill(info.socialLink, { network: s.name })} ${en.common.opensInNewTab}`}
                      className={cn(
                        "inline-flex h-11 items-center rounded-full border border-cream/30 px-4 text-small",
                        "transition-colors duration-200 hover:border-cream hover:bg-cream/10",
                      )}
                    >
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <Placeholder tone="dark" label={info.social} dataKey="company.social" />
            )}
          </Row>
        </dl>
      </address>
    </div>
  );
}
