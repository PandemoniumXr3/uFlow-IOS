import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { BetaForm } from "@/components/beta-form";
import { Reveal } from "@/components/reveal";
import { BetaInvite } from "@/components/sections/closing";
import { storeKind } from "@/lib/beta";
import { getDictionary } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { href, site, type Locale } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/beta">): Promise<Metadata> {
  return pageMetadata((await params).locale as Locale, "/beta", "beta");
}

export default async function BetaPage({ params }: PageProps<"/[locale]/beta">) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  const b = t.betaPage;
  const open = storeKind() !== null;

  return (
    <>
      <PageHero eyebrow={b.eyebrow} title={b.title} body={b.body} />

      <section className="bg-paper py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <div>
            <Reveal>
              <h2 className="eyebrow text-blue">{b.stepsTitle}</h2>
              <ol className="mt-6 border-t border-line">
                {b.steps.map((s, i) => (
                  <li key={s.k} className="grid grid-cols-[2.5rem_1fr] border-b border-line py-5">
                    <span className="font-mono text-xs text-ink-3 tabular">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <p className="font-semibold tracking-[-0.015em]">{s.k}</p>
                      <p className="mt-1 text-sm leading-relaxed text-ink-2">{s.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={0.05}>
              <h2 className="eyebrow mt-14 text-blue">{b.focusTitle}</h2>
              <ul className="mt-5 space-y-2.5">
                {b.focus.map((f) => (
                  <li key={f} className="flex gap-3 text-ink-2">
                    <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-blue" />
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>

            {site.testflightUrl && (
              <Reveal delay={0.1}>
                <div className="mt-14 rounded-xl3 bg-navy-950 p-7 text-white">
                  <p className="eyebrow text-blue-300">{b.testflightReady}</p>
                  <p className="mt-3 text-white/70">{b.testflightReadyBody}</p>
                  <a href={site.testflightUrl} rel="noopener" className="mt-5 inline-flex items-center gap-2 font-medium text-white underline-offset-4 hover:underline">
                    {b.testflightOpen} <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                </div>
              </Reveal>
            )}
          </div>

          <Reveal delay={0.05} className="order-first lg:order-none lg:sticky lg:top-24 lg:self-start">
            <div id="register" className="scroll-mt-24" />
            {open ? (
              <BetaForm t={t.form} locale={locale} privacyHref={href(locale, "/privacy")} />
            ) : (
              <div role="status" className="rounded-xl3 bg-white p-8 ring-1 ring-line md:p-10">
                <h2 className="headline text-2xl md:text-3xl">{t.form.closedTitle}</h2>
                <p className="mt-3 leading-relaxed text-ink-2">{t.form.closedBody}</p>
                {site.contactEmail ? (
                  <a
                    href={`mailto:${site.contactEmail}?subject=${encodeURIComponent("uFlow beta")}`}
                    className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-chevron px-6 font-medium text-white hover:brightness-110"
                  >
                    <Mail className="size-4" aria-hidden />
                    {t.form.closedEmail}
                  </a>
                ) : (
                  <p className="mt-6 text-sm text-ink-3">{t.form.closedNoEmail}</p>
                )}
              </div>
            )}
          </Reveal>
        </div>
      </section>

      <BetaInvite locale={locale} t={t} showCta={false} />
    </>
  );
}
