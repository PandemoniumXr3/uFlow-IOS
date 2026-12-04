"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { Copy, Download, Loader2, LogOut, RefreshCw, Search, Trash2 } from "lucide-react";
import { Logo } from "./logo";
import { cx } from "./ui";

type Status = "registered" | "invited" | "testing" | "feedback";
type Applicant = {
  id: string;
  firstName: string;
  email: string;
  platform: "iphone" | "android" | "other";
  currentApp: string;
  features: string[];
  goal: string;
  language: "en" | "nl";
  source: "website" | "app";
  status: Status;
  createdAt: string;
};

const STATUS: Record<Status, { label: string; cls: string }> = {
  registered: { label: "Registered", cls: "bg-ink/[0.05] text-ink-2 ring-ink/10" },
  invited: { label: "Invited", cls: "bg-blue/10 text-blue ring-blue/20" },
  testing: { label: "Testing", cls: "bg-green/10 text-[#137a55] ring-green/25" },
  feedback: { label: "Feedback received", cls: "bg-amber/10 text-[#8a5c05] ring-amber/25" },
};
const PLATFORM = { iphone: "iPhone", android: "Android", other: "Other" } as const;
const FEATURE: Record<string, string> = {
  planning: "Meal planning", nutrition: "Nutrition", recipes: "Recipes", stock: "Smart Stock", groceries: "Groceries",
  budget: "Budget", health: "Apple Health", ai: "AI", other: "Other",
};
const KEY = "uflow-admin";

export function AdminConsole() {
  const [pw, setPw] = useState<string | null>(null);
  const [rows, setRows] = useState<Applicant[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<Status | "all">("all");
  const [platform, setPlatform] = useState<"all" | "iphone" | "android" | "other">("all");
  const [q, setQ] = useState("");
  const [copied, setCopied] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const api = useCallback(
    async (path: string, init?: RequestInit, password = pw) => {
      const res = await fetch(path, { ...init, headers: { ...init?.headers, authorization: `Bearer ${password}` }, cache: "no-store" });
      if (res.status === 401) {
        try { sessionStorage.removeItem(KEY); } catch {}
        setPw(null);
        throw new Error("Wrong password.");
      }
      if (res.status === 404) throw new Error("Admin is not enabled. Set ADMIN_PASSWORD (12+ characters) in Netlify and redeploy.");
      if (res.status === 429) throw new Error("Too many attempts. Wait a few minutes.");
      if (!res.ok) throw new Error("Something went wrong. Try again.");
      return res;
    },
    [pw],
  );

  const load = useCallback(
    async (password = pw) => {
      if (!password) return;
      setLoading(true);
      setError(null);
      try {
        const res = await api("/api/admin/applicants", undefined, password);
        setRows(((await res.json()) as { applicants: Applicant[] }).applicants);
        setPw(password);
        try { sessionStorage.setItem(KEY, password); } catch {}
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setLoading(false);
      }
    },
    [api, pw],
  );

  useEffect(() => {
    let saved: string | null = null;
    try { saved = sessionStorage.getItem(KEY); } catch {}
    if (saved) load(saved);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const visible = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return (rows ?? []).filter(
      (r) =>
        (filter === "all" || r.status === filter) &&
        (platform === "all" || r.platform === platform) &&
        (!needle || `${r.firstName} ${r.email} ${r.goal} ${r.currentApp}`.toLowerCase().includes(needle)),
    );
  }, [rows, filter, platform, q]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: rows?.length ?? 0 };
    for (const r of rows ?? []) c[r.status] = (c[r.status] ?? 0) + 1;
    return c;
  }, [rows]);

  async function updateStatus(id: string, status: Status) {
    const prev = rows;
    setRows((r) => r?.map((x) => (x.id === id ? { ...x, status } : x)) ?? null);
    try {
      await api("/api/admin/applicants", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ id, status }) });
    } catch (e) {
      setRows(prev);
      setError((e as Error).message);
    }
  }

  async function remove(id: string) {
    try {
      await api(`/api/admin/applicants?id=${encodeURIComponent(id)}`, { method: "DELETE" });
      setRows((r) => r?.filter((x) => x.id !== id) ?? null);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setConfirmDelete(null);
    }
  }

  async function exportCsv() {
    try {
      const res = await api("/api/admin/export");
      const blob = await res.blob();
      const name = res.headers.get("content-disposition")?.match(/filename="(.+)"/)?.[1] ?? "uflow-beta-applicants.csv";
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = name;
      a.click();
      URL.revokeObjectURL(a.href);
    } catch (e) {
      setError((e as Error).message);
    }
  }

  /** Apple's TestFlight "Import from CSV" format: first name, last name, email — no header. */
  function exportTestFlight() {
    const esc = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
    const csv = visible.map((r) => [esc(r.firstName), "", esc(r.email)].join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = `testflight-invite-${visible.length}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  async function copyEmails() {
    await navigator.clipboard.writeText(visible.map((r) => r.email).join(", "));
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  function signOut() {
    try { sessionStorage.removeItem(KEY); } catch {}
    setPw(null);
    setRows(null);
  }

  /* ───────── Sign in ───────── */
  if (!rows) {
    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const value = String(new FormData(e.currentTarget).get("password") ?? "");
      if (value) load(value);
    };
    return (
      <main className="flex min-h-dvh items-center justify-center p-6">
        <form onSubmit={onSubmit} className="w-full max-w-sm rounded-xl3 bg-white p-8 ring-1 ring-line">
          <Logo />
          <h1 className="headline mt-8 text-2xl">Beta applicants</h1>
          <p className="mt-1 text-sm text-ink-3">Founder access only.</p>
          <label htmlFor="password" className="mt-6 block text-sm font-medium">Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password" autoFocus required
            className="mt-2 block w-full rounded-xl px-4 py-3 ring-1 ring-inset ring-line focus:outline-none focus:ring-2 focus:ring-blue" />
          {error && <p role="alert" className="mt-3 text-sm text-[#c52f2f]">{error}</p>}
          <button type="submit" disabled={loading}
            className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-chevron font-medium text-white disabled:opacity-70">
            {loading && <Loader2 className="size-4 animate-spin" aria-hidden />} Sign in
          </button>
        </form>
      </main>
    );
  }

  /* ───────── Console ───────── */
  const tab = (key: Status | "all", label: string) => (
    <button key={key} type="button" onClick={() => setFilter(key)} aria-pressed={filter === key}
      className={cx("rounded-full px-3.5 py-1.5 text-sm ring-1 ring-inset transition-colors",
        filter === key ? "bg-ink text-white ring-ink" : "bg-white text-ink-2 ring-line hover:ring-ink/20")}>
      {label} <span className={cx("tabular ml-1", filter === key ? "text-white/60" : "text-ink-3")}>{counts[key] ?? 0}</span>
    </button>
  );

  return (
    <main className="min-h-dvh">
      <header className="sticky top-0 z-10 border-b border-line bg-white/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
          <div className="flex items-center gap-4">
            <Logo />
            <span className="hidden text-sm text-ink-3 sm:inline">Beta applicants</span>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => load()} className="inline-flex h-9 items-center gap-2 rounded-full px-3 text-sm ring-1 ring-line hover:bg-paper" aria-label="Refresh">
              <RefreshCw className={cx("size-4", loading && "animate-spin")} aria-hidden /> <span className="hidden sm:inline">Refresh</span>
            </button>
            <button type="button" onClick={exportCsv} className="inline-flex h-9 items-center gap-2 rounded-full bg-chevron px-4 text-sm font-medium text-white">
              <Download className="size-4" aria-hidden /> Export CSV
            </button>
            <button type="button" onClick={signOut} className="inline-flex size-9 items-center justify-center rounded-full ring-1 ring-line hover:bg-paper" aria-label="Sign out">
              <LogOut className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8">
        <div className="flex flex-wrap gap-2">
          {tab("all", "All")}
          {(Object.keys(STATUS) as Status[]).map((s) => tab(s, STATUS[s].label))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <label className="relative flex-1 sm:max-w-xs">
            <span className="sr-only">Search</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-3" aria-hidden />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, email, notes"
              className="h-10 w-full rounded-full bg-white pl-10 pr-4 text-sm ring-1 ring-inset ring-line focus:outline-none focus:ring-2 focus:ring-blue" />
          </label>
          <label className="text-sm text-ink-2">
            <span className="sr-only">Platform</span>
            <select value={platform} onChange={(e) => setPlatform(e.target.value as typeof platform)}
              className="h-10 rounded-full bg-white px-4 text-sm ring-1 ring-inset ring-line">
              <option value="all">All platforms</option>
              <option value="iphone">iPhone</option>
              <option value="android">Android</option>
              <option value="other">Other</option>
            </select>
          </label>
          <button type="button" onClick={copyEmails} disabled={!visible.length}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-sm ring-1 ring-inset ring-line hover:bg-paper disabled:opacity-50">
            <Copy className="size-4" aria-hidden /> {copied ? "Copied!" : `Copy ${visible.length} email${visible.length === 1 ? "" : "s"}`}
          </button>
          <button type="button" onClick={exportTestFlight} disabled={!visible.length}
            title="First name, last name, email — the format App Store Connect imports"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-sm ring-1 ring-inset ring-line hover:bg-paper disabled:opacity-50">
            <Download className="size-4" aria-hidden /> TestFlight CSV ({visible.length})
          </button>
        </div>

        {error && <p role="alert" className="mt-4 rounded-xl bg-[#fdecec] px-4 py-3 text-sm text-[#a42424]">{error}</p>}

        {visible.length === 0 ? (
          <p className="mt-16 text-center text-ink-3">{rows.length ? "No applicants match these filters." : "No registrations yet."}</p>
        ) : (
          <div className="mt-6 overflow-x-auto rounded-xl3 bg-white ring-1 ring-line">
            <table className="w-full min-w-[960px] text-left text-sm">
              <thead className="border-b border-line text-xs uppercase tracking-wider text-ink-3">
                <tr>
                  <th className="px-5 py-3 font-medium">Applicant</th>
                  <th className="px-3 py-3 font-medium">Platform</th>
                  <th className="px-3 py-3 font-medium">Interests</th>
                  <th className="px-3 py-3 font-medium">Notes</th>
                  <th className="px-3 py-3 font-medium">Registered</th>
                  <th className="px-3 py-3 font-medium">Status</th>
                  <th className="px-3 py-3"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line align-top">
                {visible.map((r) => (
                  <tr key={r.id} className="hover:bg-paper/60">
                    <td className="px-5 py-4">
                      <p className="font-medium">{r.firstName}</p>
                      <a href={`mailto:${r.email}`} className="text-ink-3 hover:text-blue">{r.email}</a>
                      <p className="mt-1 font-mono text-[0.6875rem] uppercase text-ink-3">{r.language} · {r.source}</p>
                    </td>
                    <td className="px-3 py-4">{PLATFORM[r.platform]}</td>
                    <td className="max-w-[14rem] px-3 py-4">
                      <div className="flex flex-wrap gap-1">
                        {r.features.length ? r.features.map((f) => (
                          <span key={f} className="rounded-full bg-paper px-2 py-0.5 text-xs text-ink-2 ring-1 ring-line">{FEATURE[f] ?? f}</span>
                        )) : <span className="text-ink-3">—</span>}
                      </div>
                    </td>
                    <td className="max-w-[18rem] px-3 py-4 text-ink-2">
                      {r.currentApp && <p><span className="text-ink-3">Uses:</span> {r.currentApp}</p>}
                      {r.goal && <p className="mt-1 whitespace-pre-line">{r.goal}</p>}
                      {!r.currentApp && !r.goal && <span className="text-ink-3">—</span>}
                    </td>
                    <td className="tabular whitespace-nowrap px-3 py-4 text-ink-2">
                      {new Date(r.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                    </td>
                    <td className="px-3 py-4">
                      <label className="sr-only" htmlFor={`s-${r.id}`}>Status for {r.firstName}</label>
                      <select id={`s-${r.id}`} value={r.status} onChange={(e) => updateStatus(r.id, e.target.value as Status)}
                        className={cx("rounded-full px-3 py-1.5 text-xs font-medium ring-1 ring-inset", STATUS[r.status].cls)}>
                        {(Object.keys(STATUS) as Status[]).map((s) => <option key={s} value={s}>{STATUS[s].label}</option>)}
                      </select>
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-right">
                      {confirmDelete === r.id ? (
                        <span className="inline-flex items-center gap-1">
                          <button type="button" onClick={() => remove(r.id)} className="rounded-full bg-[#c52f2f] px-3 py-1.5 text-xs font-medium text-white">Delete</button>
                          <button type="button" onClick={() => setConfirmDelete(null)} className="rounded-full px-3 py-1.5 text-xs ring-1 ring-line">Cancel</button>
                        </span>
                      ) : (
                        <button type="button" onClick={() => setConfirmDelete(r.id)} aria-label={`Delete ${r.firstName}`}
                          className="inline-flex size-8 items-center justify-center rounded-full text-ink-3 hover:bg-[#fdecec] hover:text-[#c52f2f]">
                          <Trash2 className="size-4" aria-hidden />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="mt-6 text-xs text-ink-3">Deleting is permanent. Use it for deletion requests and test records.</p>
      </div>
    </main>
  );
}
