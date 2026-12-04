import Link from "next/link";
import { Logo } from "./logo";
import { LanguageSwitcher } from "./language-switcher";
import { betaHref, href, site, type Locale } from "@/lib/site";
import type { Dictionary } from "@/lib/i18n";

export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  const year = new Date().getFullYear();
  const cols = [
    {
      title: t.footer.product,
      links: [
        { label: t.nav.features, to: href(locale, "/features") },
        { label: t.nav.how, to: `${href(locale, "/")}#how`.replace("//#", "/#") },
        { label: t.common.joinBeta, to: betaHref(locale) },
        { label: t.footer.betaInfo, to: href(locale, "/beta") },
        { label: t.nav.faq, to: `${href(locale, "/")}#faq`.replace("//#", "/#") },
      ],
    },
    {
      title: t.footer.company,
      links: [
        { label: t.nav.about, to: href(locale, "/about") },
        { label: t.footer.contact, to: href(locale, "/support") },
      ],
    },
    {
      title: t.footer.legal,
      links: [
        { label: t.meta.pages.privacy.title, to: href(locale, "/privacy") },
        { label: t.meta.pages.terms.title, to: href(locale, "/terms") },
        { label: t.meta.pages.support.title, to: href(locale, "/support") },
      ],
    },
  ];

  return (
    <footer className="bg-navy-950 text-white">
      <div className="container-x py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Logo dark />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">{t.footer.tagline}</p>
            <LanguageSwitcher locale={locale} label={t.common.language} className="mt-6 inline-flex" />
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h2 className="eyebrow text-white/40">{c.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.to} className="text-sm text-white/70 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/[0.08] pt-8 text-xs leading-relaxed text-white/40 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl space-y-1.5">
            <p>{t.footer.disclaimer}</p>
            <p>{t.footer.apple}</p>
          </div>
          <p className="shrink-0">
            © {year} {site.legal.entityName ?? "uFlow"}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
