"use client";

import { useEffect } from "react";
import { ExternalLink, GitBranch, ShieldCheck, Layers, Zap, Info } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useLanguage } from "@/lib/i18n/language";

const channelIcons = {
  mainline: GitBranch,
  stable: ShieldCheck,
  lts: Layers,
  next: Zap,
} as const;

export default function VersionsPage() {
  const { t, lang } = useLanguage();

  useEffect(() => {
    document.title = `${t.versions.metaTitle} · kernel.walk`;
  }, [t.versions.metaTitle, lang]);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
      {/* Heading */}
      <Badge variant="success" className="font-mono">
        {t.versions.asOf}
      </Badge>
      <h1 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight">
        {t.versions.heading}
      </h1>
      <p className="mt-3 text-[15px] leading-7 text-zinc-300 max-w-3xl">
        {t.versions.sub}
      </p>

      <div className="mt-8 flex gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.05] p-4">
        <Info className="size-4.5 text-emerald-400 shrink-0 mt-0.5" />
        <p className="text-sm leading-6 text-zinc-300">{t.versions.readingNote}</p>
      </div>

      {/* kernel.org channels */}
      <h2 className="mt-14 text-2xl font-bold tracking-tight">
        {t.versions.channelsTitle}
      </h2>
      <p className="mt-1.5 text-sm text-muted-foreground">
        {t.versions.channelsSub}
      </p>

      <div className="grid gap-4 md:grid-cols-2 mt-6">
        {t.versions.channels.map((c) => {
          const Icon = channelIcons[c.key as keyof typeof channelIcons] ?? GitBranch;
          return (
            <div key={c.key} className="rounded-xl border bg-card p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 ring-1 ring-emerald-500/25">
                    <Icon className="size-4.5 text-emerald-400" />
                  </span>
                  <span className="font-mono font-semibold text-lg code-ltr">
                    {c.name}
                  </span>
                </span>
                <Badge variant="muted" className="font-mono code-ltr">
                  {c.version}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-3">{c.who}</p>
              <p className="text-sm leading-6 text-zinc-300 mt-2">{c.cadence}</p>

              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  {c.moreTitle}
                </p>
                <ul className="mt-2 space-y-1.5">
                  {c.more.map((m, i) => (
                    <li key={i} className="text-sm leading-6 text-zinc-300 flex gap-2">
                      <span className="text-emerald-500/70 select-none">▸</span>
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 rounded-lg border border-amber-500/25 bg-amber-500/[0.05] p-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                  {c.lessTitle}
                </p>
                <p className="text-sm leading-6 text-zinc-300 mt-1">{c.less}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Comparison table */}
      <h2 className="mt-14 text-2xl font-bold tracking-tight">
        {t.versions.tableTitle}
      </h2>
      <p className="mt-1.5 text-sm text-muted-foreground">
        {t.versions.tableSub}
      </p>

      <div className="mt-6 overflow-x-auto rounded-xl border bg-card">
        <table className="w-full min-w-[760px] text-sm">
          <thead>
            <tr className="border-b bg-muted/40">
              {t.versions.table.head.map((h, i) => (
                <th
                  key={i}
                  className="px-3 py-2.5 text-start font-semibold text-zinc-300 whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.versions.table.rows.map((row, i) => (
              <tr key={i} className="border-b last:border-0 hover:bg-accent/40">
                {row.map((cell, j) => (
                  <td
                    key={j}
                    className={`px-3 py-2.5 align-top ${
                      j === 0
                        ? "font-mono text-emerald-400 whitespace-nowrap"
                        : "text-zinc-300"
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Distro packages & community kernels */}
      <h2 className="mt-14 text-2xl font-bold tracking-tight">
        {t.versions.distroTitle}
      </h2>
      <p className="mt-1.5 text-sm text-muted-foreground">
        {t.versions.distroSub}
      </p>

      <div className="grid gap-4 sm:grid-cols-2 mt-6">
        {t.versions.distros.map((d) => (
          <div key={d.key} className="rounded-xl border bg-card p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-semibold font-mono code-ltr">{d.name}</span>
              <Badge variant="muted" className="font-mono text-[10px]">
                {d.tag}
              </Badge>
            </div>
            <p className="text-sm leading-6 text-zinc-300 mt-2.5">{d.desc}</p>
            <p className="text-sm leading-6 text-emerald-400/90 mt-2">{d.more}</p>
          </div>
        ))}
      </div>

      {/* Rule of thumb */}
      <Separator className="my-14" />
      <h2 className="text-2xl font-bold tracking-tight">{t.versions.pickTitle}</h2>
      <ul className="mt-5 space-y-3">
        {t.versions.pick.map((p, i) => (
          <li
            key={i}
            className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5 rounded-xl border bg-card p-4"
          >
            <span className="text-sm font-semibold text-emerald-400 sm:w-64 shrink-0">
              {p.if}
            </span>
            <span className="text-sm leading-6 text-zinc-300">{p.then}</span>
          </li>
        ))}
      </ul>

      {/* References */}
      <div className="mt-12 flex flex-wrap gap-x-6 gap-y-2.5">
        {t.versions.links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-emerald-400 transition-colors"
          >
            <ExternalLink className="size-3.5" /> {l.label}
          </a>
        ))}
      </div>
    </div>
  );
}
