/**
 * Beta registration — validation, storage and applicant management.
 *
 * ONE database for every registration (website + app):
 *   • On Netlify  → Netlify Blobs store "beta-applicants" (free, built in, no keys).
 *   • Local dev   → a JSON file in .data/ (set BETA_STORE=file) so the full flow
 *                   can be tested without Netlify.
 *
 * Each applicant is stored under sha256(lowercased email). Creation uses an
 * atomic "only if new" write, so the same email can never be registered twice,
 * even if two requests arrive at the same moment.
 */
import "server-only";
import { createHash, randomUUID } from "node:crypto";
import { mkdir, open, readFile, rename, unlink, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

/* ───────────────────────── Types ───────────────────────── */

export const PLATFORMS = ["iphone", "android", "other"] as const;
export const FEATURES = [
  "planning",
  "nutrition",
  "recipes",
  "stock",
  "groceries",
  "budget",
  "health",
  "ai",
  "other",
] as const;
export const STATUSES = ["registered", "invited", "testing", "feedback"] as const;

export type Platform = (typeof PLATFORMS)[number];
export type Feature = (typeof FEATURES)[number];
export type ApplicantStatus = (typeof STATUSES)[number];

export type Applicant = {
  id: string;
  firstName: string;
  email: string;
  platform: Platform;
  currentApp: string;
  features: Feature[];
  goal: string;
  language: "en" | "nl";
  source: "website" | "app";
  consentAt: string;
  status: ApplicantStatus;
  createdAt: string;
  updatedAt: string;
};

export type FieldError = "firstName" | "email" | "platform" | "consent";

/* ───────────────────────── Validation ───────────────────────── */

// Pragmatic, RFC-safe-enough check: one @, no spaces, a dot in the domain, sane lengths.
const EMAIL = /^[^\s@]{1,64}@[^\s@.]+(?:\.[^\s@.]+)*\.[a-z]{2,}$/i;

export function normaliseEmail(v: string) {
  return v.trim().toLowerCase();
}

export function validate(
  raw: Record<string, unknown>,
): { ok: true; data: Omit<Applicant, "id" | "status" | "createdAt" | "updatedAt" | "consentAt"> } | { ok: false; errors: FieldError[] } {
  const str = (v: unknown, max: number) =>
    typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "";

  const firstName = str(raw.firstName, 60);
  const email = normaliseEmail(str(raw.email, 254));
  const platform = str(raw.platform, 10) as Platform;
  const features = Array.isArray(raw.features)
    ? [...new Set(raw.features.filter((f): f is Feature => FEATURES.includes(f as Feature)))]
    : [];
  const consent = raw.consent === true;

  const errors: FieldError[] = [];
  if (!firstName) errors.push("firstName");
  if (!EMAIL.test(email)) errors.push("email");
  if (!PLATFORMS.includes(platform)) errors.push("platform");
  if (!consent) errors.push("consent");
  if (errors.length) return { ok: false, errors };

  return {
    ok: true,
    data: {
      firstName,
      email,
      platform,
      currentApp: str(raw.currentApp, 120),
      features,
      goal: str(raw.goal, 800),
      language: raw.language === "nl" ? "nl" : "en",
      source: raw.source === "app" ? "app" : "website",
    },
  };
}

/* ───────────────────────── Storage drivers ───────────────────────── */

type Driver = {
  /** Returns false when the key already exists. */
  createIfNew(key: string, value: Applicant): Promise<boolean>;
  get(key: string): Promise<Applicant | null>;
  put(key: string, value: Applicant): Promise<void>;
  remove(key: string): Promise<void>;
  all(): Promise<Applicant[]>;
};

/**
 * Which store is active. On Netlify builds this is inlined as "netlify"
 * (see next.config.ts). Locally, set BETA_STORE=file to test.
 */
export function storeKind(): "netlify" | "file" | null {
  const v = process.env.BETA_STORE;
  if (v === "netlify" || v === "file") return v;
  return null;
}

async function netlifyDriver(): Promise<Driver> {
  const { getStore } = await import("@netlify/blobs");
  const store = getStore({ name: "beta-applicants", consistency: "strong" });
  return {
    async createIfNew(key, value) {
      const r = await store.setJSON(key, value, { onlyIfNew: true });
      return r.modified;
    },
    async get(key) {
      return ((await store.get(key, { type: "json" })) as Applicant | null) ?? null;
    },
    async put(key, value) {
      await store.setJSON(key, value);
    },
    async remove(key) {
      await store.delete(key);
    },
    async all() {
      const out: Applicant[] = [];
      for await (const page of store.list({ paginate: true })) {
        const rows = await Promise.all(page.blobs.map((b) => store.get(b.key, { type: "json" }) as Promise<Applicant | null>));
        for (const r of rows) if (r) out.push(r);
      }
      return out;
    },
  };
}

/** Local-only JSON file store. Writes are serialised and atomic (tmp + rename). */
function fileDriver(): Driver {
  const file = process.env.BETA_STORE_FILE ?? join(/*turbopackIgnore: true*/ process.cwd(), ".data", "beta-applicants.json");
  const read = async (): Promise<Record<string, Applicant>> => {
    try {
      return JSON.parse(await readFile(/*turbopackIgnore: true*/ file, "utf8"));
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code === "ENOENT") return {};
      throw e;
    }
  };
  const write = async (data: Record<string, Applicant>) => {
    const tmp = `${file}.${process.pid}.${randomUUID()}.tmp`;
    await writeFile(/*turbopackIgnore: true*/ tmp, JSON.stringify(data, null, 2));
    await rename(/*turbopackIgnore: true*/ tmp, file);
  };
  // Cross-process lock: an exclusively-created lock file (works across server workers).
  const locked = async <T>(fn: () => Promise<T>): Promise<T> => {
    await mkdir(/*turbopackIgnore: true*/ dirname(file), { recursive: true });
    const lock = `${file}.lock`;
    for (let i = 0; ; i++) {
      try {
        const h = await open(/*turbopackIgnore: true*/ lock, "wx");
        await h.close();
        break;
      } catch (e) {
        if ((e as NodeJS.ErrnoException).code !== "EEXIST" || i > 200) throw e;
        await new Promise((r) => setTimeout(r, 15));
      }
    }
    try {
      return await fn();
    } finally {
      await unlink(/*turbopackIgnore: true*/ lock).catch(() => {});
    }
  };
  return {
    createIfNew: (key, value) =>
      locked(async () => {
        const d = await read();
        if (d[key]) return false;
        d[key] = value;
        await write(d);
        return true;
      }),
    get: async (key) => (await read())[key] ?? null,
    put: (key, value) =>
      locked(async () => {
        const d = await read();
        d[key] = value;
        await write(d);
      }),
    remove: (key) =>
      locked(async () => {
        const d = await read();
        delete d[key];
        await write(d);
      }),
    all: async () => Object.values(await read()),
  };
}

async function driver(): Promise<Driver> {
  const kind = storeKind();
  if (kind === "netlify") return netlifyDriver();
  if (kind === "file") return fileDriver();
  throw new Error("No beta store configured");
}

/* ───────────────────────── Operations ───────────────────────── */

export const keyFor = (email: string) => createHash("sha256").update(normaliseEmail(email)).digest("hex");

export type RegisterResult = "created" | "duplicate";

export async function register(input: Extract<ReturnType<typeof validate>, { ok: true }>["data"]): Promise<RegisterResult> {
  const now = new Date().toISOString();
  const applicant: Applicant = {
    ...input,
    id: randomUUID(),
    consentAt: now,
    status: "registered",
    createdAt: now,
    updatedAt: now,
  };
  const d = await driver();
  return (await d.createIfNew(keyFor(input.email), applicant)) ? "created" : "duplicate";
}

export async function listApplicants(): Promise<Applicant[]> {
  const rows = await (await driver()).all();
  return rows.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

async function findKeyById(id: string): Promise<{ key: string; row: Applicant } | null> {
  const rows = await (await driver()).all();
  const row = rows.find((r) => r.id === id);
  return row ? { key: keyFor(row.email), row } : null;
}

export async function setStatus(id: string, status: ApplicantStatus): Promise<Applicant | null> {
  const hit = await findKeyById(id);
  if (!hit) return null;
  const next = { ...hit.row, status, updatedAt: new Date().toISOString() };
  await (await driver()).put(hit.key, next);
  return next;
}

export async function removeApplicant(id: string): Promise<boolean> {
  const hit = await findKeyById(id);
  if (!hit) return false;
  await (await driver()).remove(hit.key);
  return true;
}

/* ───────────────────────── CSV ───────────────────────── */

export function toCsv(rows: Applicant[]) {
  const cols: (keyof Applicant)[] = [
    "createdAt", "firstName", "email", "platform", "status", "features", "currentApp", "goal", "language", "source", "consentAt", "updatedAt", "id",
  ];
  const esc = (v: unknown) => {
    let s = Array.isArray(v) ? v.join("; ") : String(v ?? "");
    // Neutralise spreadsheet formula injection.
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return /[",\n\r;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return "﻿" + [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\r\n");
}

/* ───────────────────────── Admin auth ───────────────────────── */

/** Constant-time comparison so response timing doesn't leak the password. */
export function checkAdmin(header: string | null): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || expected.length < 12 || !header?.startsWith("Bearer ")) return false;
  const a = createHash("sha256").update(header.slice(7)).digest();
  const b = createHash("sha256").update(expected).digest();
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

export function adminEnabled() {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.length >= 12 && storeKind());
}
