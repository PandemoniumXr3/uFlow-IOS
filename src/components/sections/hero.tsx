import type React from "react";
import { ArrowRight } from "lucide-react";
import { ButtonLink, cx } from "../ui";
import { Screen } from "../phone";
import { Chevron } from "../chevron";
import { betaHref, href, type Locale } from "@/lib/site";
import type { Dictionary } from "@/lib/i18n";
import { screenshots } from "@/lib/status";

export function Hero({ locale, t }: { locale: Locale; t: Dictionary }) {
  const isConcept = !screenshots.today;
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 pt-28 text-white md:pt-36">
      <div aria-hidden className="grid-lines absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="absolute left-1/2 top-[38%] -z-10 h-[720px] w-[720px] -translate-x-1/2 rounded-full bg-blue/20 blur-[140px] lg:left-[72%]"
      />
      <Chevron
        stroke={22}
        className="absolute left-1/2 top-[18%] -z-10 w-[860px] -translate-x-1/2 opacity-[0.22] blur-[40px] lg:left-[74%]"
      />

      <div className="container-x grid items-center gap-16 pb-20 lg:grid-cols-[1.4fr_1fr] lg:gap-4 lg:pb-28">
        <div>
          <div className="rise" style={{ "--rise-delay": "100ms" } as React.CSSProperties}>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] py-1 pl-1 pr-3 text-xs text-white/70 ring-1 ring-inset ring-white/10">
              <span className="rounded-full bg-blue px-2 py-0.5 font-mono text-[0.625rem] font-medium uppercase tracking-wider text-white">
                Beta
              </span>
              {t.hero.eyebrow}
            </p>
          </div>

          <div className="rise" style={{ "--rise-delay": "150ms" } as React.CSSProperties}>
            <h1 className="display mt-7 text-[3.25rem] sm:text-7xl lg:text-[4.5rem] xl:text-[5.25rem]">
              <span className="block">{t.hero.titleA}</span>
              <span className="text-chevron block pb-[0.08em]">{t.hero.titleB}</span>
            </h1>
          </div>

          <div className="rise" style={{ "--rise-delay": "200ms" } as React.CSSProperties}>
            <p className="mt-7 max-w-lg text-pretty text-lg leading-relaxed text-white/65 md:text-xl">{t.hero.body}</p>
          </div>

          <div className="rise" style={{ "--rise-delay": "250ms" } as React.CSSProperties}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <ButtonLink href={betaHref(locale)} className="h-12 px-6">
                {t.common.joinBeta}
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </ButtonLink>
              <ButtonLink href={href(locale, "/features")} variant="ghost-dark" className="h-12 px-6">
                {t.common.explore}
              </ButtonLink>
            </div>
          </div>

          <div className="rise" style={{ "--rise-delay": "300ms" } as React.CSSProperties}>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/45">
              {t.hero.meta.map((m) => (
                <li key={m} className="flex items-center gap-2">
                  <span aria-hidden className="size-1 rounded-full bg-blue-400" />
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rise relative mx-auto flex justify-center lg:justify-end" style={{ "--rise-delay": "250ms" } as React.CSSProperties}>
          <div className="relative">
            <div aria-hidden className="absolute -right-44 top-20 hidden rotate-[8deg] scale-[0.86] opacity-55 xl:block">
              <Screen name="recipes" locale={locale} conceptLabel="" />
            </div>
            <Screen name="today" locale={locale} conceptLabel={t.common.concept} priority className="relative" />
          </div>
        </div>
      </div>

      {isConcept && (
        <p className={cx("container-x pb-8 text-right text-xs text-white/35")}>{t.common.conceptNote}</p>
      )}
    </section>
  );
}
