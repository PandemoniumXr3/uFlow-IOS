import { ArrowRight, Plus } from "lucide-react";
import { ButtonLink, SectionHeader, StatusBadge } from "../ui";
import { Chevron } from "../chevron";
import { Reveal } from "../reveal";
import { roadmapStatus, type RoadmapKey } from "@/lib/status";
import { betaHref, href, type Locale } from "@/lib/site";
import type { Dictionary } from "@/lib/i18n";

/* ───────────── Founding beta ───────────── */

export function BetaInvite({ locale, t, showCta = true }: { locale: Locale; t: Dictionary; showCta?: boolean }) {
  return (
    <section id="beta" className="relative isolate overflow-hidden bg-navy-950 py-24 text-white md:py-36">
      <div aria-hidden className="absolute -bottom-40 left-1/2 -z-10 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-blue/20 blur-[120px]" />
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <Reveal>
            <SectionHeader dark eyebrow={t.beta.eyebrow} title={t.beta.title} body={t.beta.body} />
            {showCta && (
              <ButtonLink href={betaHref(locale)} className="mt-10 h-12 px-6">
                {t.beta.cta}
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </ButtonLink>
            )}
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="grid gap-px overflow-hidden rounded-xl3 bg-white/[0.08] ring-1 ring-white/[0.08] sm:grid-cols-2">
              {t.beta.points.map((p) => (
                <div key={p.k} className="bg-navy-950 p-6 md:p-7">
                  <dt className="font-semibold tracking-[-0.015em]">{p.k}</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-white/55">{p.d}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-xs leading-relaxed text-white/40">{t.beta.fine}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Roadmap ───────────── */

export function Roadmap({ t }: { t: Dictionary }) {
  const keys = Object.keys(roadmapStatus) as RoadmapKey[];
  return (
    <section id="roadmap" className="bg-white py-24 md:py-36">
      <div className="container-x">
        <Reveal>
          <SectionHeader eyebrow={t.roadmap.eyebrow} title={t.roadmap.title} body={t.roadmap.body} />
        </Reveal>
        <ol className="mt-16 grid gap-x-10 border-t border-line md:grid-cols-2">
          {keys.map((k, i) => {
            const item = t.roadmap.items[k];
            return (
              <Reveal as="li" key={k} delay={i * 0.03} className="flex items-start gap-5 border-b border-line py-7">
                <span className="mt-1 font-mono text-xs text-ink-3 tabular">{String(i + 1).padStart(2, "0")}</span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold tracking-[-0.02em]">{item.k}</h3>
                    <StatusBadge status={roadmapStatus[k]} label={t.common.status[roadmapStatus[k]]} />
                  </div>
                  <p className="mt-1.5 text-ink-2">{item.d}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ───────────── FAQ ───────────── */

export function Faq({ t }: { t: Dictionary }) {
  return (
    <section id="faq" className="bg-paper py-24 md:py-36">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <Reveal>
          <SectionHeader eyebrow={t.faq.eyebrow} title={t.faq.title} />
        </Reveal>
        <Reveal delay={0.05}>
          <div className="border-t border-line">
            {t.faq.items.map((f) => (
              <details key={f.q} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-medium tracking-[-0.015em] text-ink marker:hidden [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus
                    aria-hidden
                    className="size-5 shrink-0 text-ink-3 transition-transform duration-300 group-open:rotate-45 group-open:text-blue"
                  />
                </summary>
                <p className="-mt-1 max-w-2xl pb-7 leading-relaxed text-ink-2">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── Final CTA ───────────── */

export function FinalCta({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section className="bg-paper pb-24 md:pb-32">
      <div className="container-x">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-navy-950 px-8 py-16 text-white md:px-16 md:py-24">
            <Chevron stroke={30} className="absolute -bottom-24 -right-16 -z-10 w-[560px] opacity-35 md:-right-6 md:opacity-90" />
            <Chevron stroke={30} className="absolute -bottom-24 -right-16 -z-10 w-[560px] opacity-60 blur-[50px] md:-right-6" />
            <h2 className="display max-w-3xl text-balance text-[2.5rem] sm:text-6xl lg:text-7xl">{t.finalCta.title}</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/65">{t.finalCta.body}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href={betaHref(locale)} className="h-12 px-6">
                {t.common.joinBeta}
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </ButtonLink>
              <p className="flex items-center font-mono text-xs uppercase tracking-wider text-white/50">{t.common.iphoneFirst}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── Pricing (unpublished) ─────────────
 * Not rendered anywhere until site.showPricing is true AND real plans exist.
 * Prices are intentionally absent.
 */
export function PricingPlaceholder({ t }: { t: Dictionary }) {
  return (
    <section id="pricing" className="bg-white py-24 md:py-36">
      <div className="container-x">
        <SectionHeader center eyebrow={t.pricing.eyebrow} title={t.pricing.title} body={t.pricing.body} />
      </div>
    </section>
  );
}
