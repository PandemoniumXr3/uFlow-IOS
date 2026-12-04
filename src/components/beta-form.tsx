"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Check, CheckCircle2, Info, Loader2 } from "lucide-react";
import { cx } from "./ui";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/site";

type Field = "firstName" | "email" | "platform" | "consent";
type State = "idle" | "submitting" | "success" | "duplicate" | "error" | "rate" | "offline";
type T = Dictionary["form"];

const EMAIL = /^[^\s@]{1,64}@[^\s@.]+(?:\.[^\s@.]+)*\.[a-z]{2,}$/i;
const FEATURE_KEYS = ["planning", "nutrition", "recipes", "stock", "groceries", "budget", "health", "ai", "other"] as const;

export function BetaForm({ t, locale, privacyHref }: { t: T; locale: Locale; privacyHref: string }) {
  const [state, setState] = useState<State>("idle");
  const [errors, setErrors] = useState<Set<Field>>(new Set());
  const [platform, setPlatform] = useState<string>("");
  const [source, setSource] = useState<"website" | "app">("website");
  const started = useRef(Date.now());
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    started.current = Date.now();
    if (new URLSearchParams(window.location.search).get("source") === "app") setSource("app");
  }, []);

  function check(fd: FormData) {
    const e = new Set<Field>();
    if (!String(fd.get("firstName") ?? "").trim()) e.add("firstName");
    if (!EMAIL.test(String(fd.get("email") ?? "").trim())) e.add("email");
    if (!fd.get("platform")) e.add("platform");
    if (!fd.get("consent")) e.add("consent");
    return e;
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (state === "submitting") return;
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const e = check(fd);
    setErrors(e);
    if (e.size) {
      const order: Field[] = ["firstName", "email", "platform", "consent"];
      const first = order.find((f) => e.has(f))!;
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      setState("offline");
      return;
    }
    setState("submitting");
    try {
      const res = await fetch("/api/beta", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          firstName: fd.get("firstName"),
          email: fd.get("email"),
          platform: fd.get("platform"),
          currentApp: fd.get("currentApp"),
          features: fd.getAll("features"),
          goal: fd.get("goal"),
          consent: fd.get("consent") === "on",
          language: locale,
          source,
          company: fd.get("company"),
          elapsed: Date.now() - started.current,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: Field[] };
      if (res.status === 201 && json.ok) return done("success");
      if (res.status === 409 && json.error === "duplicate") return done("duplicate");
      if (res.status === 422 && json.fields) setErrors(new Set(json.fields));
      setState(res.status === 429 ? "rate" : "error");
    } catch {
      setState(navigator.onLine === false ? "offline" : "error");
    }
  }

  function done(s: "success" | "duplicate") {
    setState(s);
  }

  // When the form collapses into the confirmation card, bring that card into view
  // and move focus to it so screen readers announce it.
  useEffect(() => {
    if (state !== "success" && state !== "duplicate") return;
    const el = resultRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
    el.focus({ preventScroll: true });
  }, [state]);

  if (state === "success" || state === "duplicate") {
    const ok = state === "success";
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="scroll-mt-24 rounded-xl3 bg-white p-8 ring-1 ring-line outline-none md:p-10">
        <span className={cx("inline-flex size-12 items-center justify-center rounded-full", ok ? "bg-chevron text-white" : "bg-blue-50 text-blue")}>
          {ok ? <Check className="size-6" strokeWidth={2.5} aria-hidden /> : <CheckCircle2 className="size-6" aria-hidden />}
        </span>
        <h2 className="headline mt-6 text-3xl md:text-4xl">{ok ? t.successTitle : t.duplicateTitle}</h2>
        <p className="mt-4 text-lg leading-relaxed text-ink-2">{ok ? t.successBody : t.duplicateBody}</p>
        {ok && (
          <p className="mt-6 flex gap-3 rounded-xl bg-paper px-4 py-3 text-sm leading-relaxed text-ink-2">
            <Info className="mt-0.5 size-4 shrink-0 text-blue" aria-hidden />
            <span>
              {t.successNote}
              {platform === "android" && <span className="mt-2 block">{t.successAndroid}</span>}
            </span>
          </p>
        )}
      </div>
    );
  }

  const err = (f: Field) => errors.has(f);
  const input =
    "mt-2 block w-full rounded-xl bg-white px-4 py-3 text-ink ring-1 ring-inset ring-line transition-shadow placeholder:text-ink-3/70 focus:outline-none focus:ring-2 focus:ring-blue aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-[#d93a3a]";
  const label = "text-sm font-medium text-ink";
  const msg = "mt-2 text-sm text-[#c52f2f]";
  const req = <span className="text-blue" aria-hidden> *</span>;
  const opt = <span className="font-normal text-ink-3"> ({t.optional})</span>;
  const chip =
    "relative flex cursor-pointer items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm ring-1 ring-inset ring-line transition-colors hover:bg-paper has-[:checked]:bg-blue-50 has-[:checked]:text-blue has-[:checked]:ring-2 has-[:checked]:ring-blue has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-blue";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-labelledby="beta-form-title"
      aria-busy={state === "submitting"}
      className="relative rounded-xl3 bg-white p-6 ring-1 ring-line shadow-[0_30px_60px_-40px_rgb(10_14_34/0.35)] md:p-10"
    >
      <h2 id="beta-form-title" className="headline text-2xl md:text-3xl">{t.title}</h2>
      <p className="mt-2 text-sm text-ink-3">{t.intro}</p>

      {/* Required */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className={label}>{t.firstName}{req}</label>
          <input id="firstName" name="firstName" autoComplete="given-name" maxLength={60} className={input} required
            aria-invalid={err("firstName")} aria-describedby={err("firstName") ? "firstName-error" : undefined} />
          {err("firstName") && <p id="firstName-error" className={msg}>{t.errors.firstName}</p>}
        </div>
        <div>
          <label htmlFor="email" className={label}>{t.email}{req}</label>
          <input id="email" name="email" type="email" inputMode="email" autoComplete="email" autoCapitalize="off" spellCheck={false}
            maxLength={254} className={input} required aria-invalid={err("email")}
            aria-describedby={err("email") ? "email-error" : "email-hint"} />
          {err("email") ? <p id="email-error" className={msg}>{t.errors.email}</p> : <p id="email-hint" className="mt-2 text-xs text-ink-3">{t.emailHint}</p>}
        </div>
      </div>

      <fieldset className="mt-6" aria-describedby={[err("platform") && "platform-error", platform && platform !== "iphone" && "platform-note"].filter(Boolean).join(" ") || undefined}>
        <legend className={label}>{t.platform}{req}</legend>
        <div className="mt-2 grid grid-cols-3 gap-2" role="radiogroup" aria-required="true">
          {(["iphone", "android", "other"] as const).map((p) => (
            <label key={p} className={chip}>
              <input type="radio" name="platform" value={p} className="sr-only" checked={platform === p} onChange={() => setPlatform(p)}
                aria-invalid={err("platform")} />
              {t.platformOptions[p]}
            </label>
          ))}
        </div>
        {platform && platform !== "iphone" && (
          <p id="platform-note" className="mt-3 flex gap-2 text-sm leading-relaxed text-ink-2">
            <Info className="mt-0.5 size-4 shrink-0 text-blue" aria-hidden />
            {platform === "android" ? t.androidNote : t.otherNote}
          </p>
        )}
        {err("platform") && <p id="platform-error" className={msg}>{t.errors.platform}</p>}
      </fieldset>

      {/* Optional */}
      <div className="mt-10 border-t border-line pt-8">
        <fieldset>
          <legend className={label}>{t.features}{opt}</legend>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {FEATURE_KEYS.map((f) => (
              <label key={f} className={cx(chip, "justify-start text-left")}>
                <input type="checkbox" name="features" value={f} className="peer sr-only" />
                <span aria-hidden className="flex size-4 shrink-0 items-center justify-center rounded-[5px] ring-1 ring-inset ring-ink/25 peer-checked:bg-blue peer-checked:ring-blue">
                  <Check className="size-3 text-white" strokeWidth={3} />
                </span>
                <span className="leading-tight">{t.featureOptions[f]}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-6">
          <label htmlFor="currentApp" className={label}>{t.currentApp}{opt}</label>
          <input id="currentApp" name="currentApp" maxLength={120} placeholder={t.currentAppPlaceholder} className={input} />
        </div>

        <div className="mt-6">
          <label htmlFor="goal" className={label}>{t.goal}{opt}</label>
          <textarea id="goal" name="goal" rows={3} maxLength={800} placeholder={t.goalPlaceholder} className={cx(input, "resize-y")}
            aria-describedby="goal-note" />
          <p id="goal-note" className="mt-2 text-xs text-ink-3">{t.privacyNote}</p>
        </div>
      </div>

      {/* Honeypot — hidden from people and assistive tech */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-8">
        <label className="flex cursor-pointer items-start gap-3">
          <input type="checkbox" name="consent" required className="mt-0.5 size-5 shrink-0 cursor-pointer rounded accent-blue"
            aria-invalid={err("consent")} aria-describedby={err("consent") ? "consent-error" : undefined} />
          <span className="text-sm leading-relaxed text-ink-2">
            {t.consentA}{" "}
            <Link href={privacyHref} target="_blank" className="text-blue underline underline-offset-2">{t.consentLink}</Link>{" "}
            {t.consentB}
            {req}
          </span>
        </label>
        {err("consent") && <p id="consent-error" className={cx(msg, "pl-8")}>{t.errors.consent}</p>}
      </div>

      <div aria-live="assertive" className="mt-6 empty:hidden">
        {(state === "error" || state === "rate" || state === "offline") && (
          <p className="rounded-xl bg-[#fdecec] px-4 py-3 text-sm text-[#a42424]">
            {state === "rate" ? t.errors.rate : state === "offline" ? t.errors.offline : t.errors.generic}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={state === "submitting"}
        className="group mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-chevron px-6 font-medium text-white shadow-[0_8px_24px_-8px_rgb(1_96_246/0.75)] transition hover:brightness-110 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {state === "submitting" ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden />
            {t.submitting}
          </>
        ) : (
          <>
            {t.submit}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </>
        )}
      </button>
    </form>
  );
}
