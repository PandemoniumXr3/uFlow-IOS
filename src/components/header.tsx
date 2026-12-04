"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./logo";
import { ButtonLink, cx } from "./ui";
import { LanguageSwitcher } from "./language-switcher";
import { betaHref, href, type Locale } from "@/lib/site";
import type { Dictionary } from "@/lib/i18n";

export function Header({ locale, t }: { locale: Locale; t: Pick<Dictionary, "nav" | "common" | "meta"> }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { label: t.nav.features, to: href(locale, "/features") },
    { label: t.nav.how, to: `${href(locale, "/")}#how`.replace("//#", "/#") },
    { label: t.nav.about, to: href(locale, "/about") },
    { label: t.nav.faq, to: `${href(locale, "/")}#faq`.replace("//#", "/#") },
  ];

  return (
    <header
      className={cx(
        "fixed inset-x-0 top-0 z-50 transition-[background,border-color,backdrop-filter] duration-500",
        scrolled || open
          ? "border-b border-white/[0.07] bg-navy-950/80 backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-transparent",
      )}
    >
      <div className="container-x flex h-16 items-center justify-between">
        <Link href={href(locale, "/")} aria-label="uFlow — home" className="rounded-lg">
          <Logo dark />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  href={l.to}
                  className="rounded-full px-3.5 py-2 text-sm text-white/65 transition-colors hover:text-white"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher locale={locale} label={t.common.language} className="hidden sm:flex" />
          <ButtonLink href={betaHref(locale)} className="hidden h-9 px-4 text-sm sm:inline-flex">
            {t.common.joinBeta}
          </ButtonLink>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full text-white ring-1 ring-white/15 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.common.close : t.common.menu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/[0.07] md:hidden">
          <nav aria-label="Mobile" className="container-x flex flex-col py-6">
            {links.map((l) => (
              <Link
                key={l.to}
                href={l.to}
                onClick={() => setOpen(false)}
                className="headline border-b border-white/[0.07] py-4 text-3xl text-white"
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-8 flex items-center justify-between">
              <LanguageSwitcher locale={locale} label={t.common.language} />
            </div>
            <ButtonLink href={betaHref(locale)} className="mt-6 h-12">
              {t.common.joinBeta}
            </ButtonLink>
          </nav>
        </div>
      )}
    </header>
  );
}
