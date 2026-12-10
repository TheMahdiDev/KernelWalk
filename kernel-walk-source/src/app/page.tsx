"use client";

import Link from "next/link";
import { useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Activity,
  BookOpen,
  GitBranch,
  Lock,
  MemoryStick,
  DoorOpen,
  FolderOpen,
  Power,
  Zap,
  Terminal,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { siteStats } from "@/data/kernel";
import { useLanguage } from "@/lib/i18n/language";

const icons: Record<string, LucideIcon> = {
  Power,
  GitBranch,
  Activity,
  MemoryStick,
  DoorOpen,
  Zap,
  FolderOpen,
  Lock,
};

export default function Home() {
  const { t, subsystems, lang, dir } = useLanguage();
  const stats = siteStats(subsystems);
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  useEffect(() => {
    document.title =
      lang === "fa"
        ? "kernel.walk — کرنل لینوکس، خط‌به‌خط"
        : "kernel.walk — the Linux kernel, line by line";
  }, [lang]);

  return (
    <div>
      {/* Hero */}
      <section className="bg-grid border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 sm:py-20 lg:py-28">
          <div className="max-w-3xl">
            <Badge variant="success" className="font-mono mb-5">
              {t.hero.badge}
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.15]">
              {t.hero.titleA}{" "}
              <span className="text-emerald-500">{t.hero.titleAccent}</span>
              {t.hero.titleB}
            </h1>
            <p className="mt-5 text-lg leading-8 text-zinc-400 max-w-2xl">
              {t.hero.descA}{" "}
              <span className="font-mono text-zinc-200 code-ltr">
                {t.hero.names.join(", ")}
              </span>
              {", "}
              {t.hero.descB}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href="/s/boot">
                  {t.hero.ctaStart}{" "}
                  <span className="font-mono">start_kernel()</span>
                  <Arrow />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/versions">{t.hero.ctaVersions}</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/about">{t.hero.ctaHow}</Link>
              </Button>
            </div>
            <dl className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-xl">
              {[
                { n: stats.subsystems, l: t.hero.stats.subsystems },
                { n: stats.functions, l: t.hero.stats.functions },
                { n: stats.totalLines, l: t.hero.stats.sourceLines },
                {
                  n: `${Math.round((stats.annotated / stats.totalLines) * 100)}%`,
                  l: t.hero.stats.annotated,
                },
              ].map((s) => (
                <div key={s.l}>
                  <dt className="text-3xl font-bold font-mono text-emerald-500">
                    {s.n}
                  </dt>
                  <dd className="text-sm text-muted-foreground">{s.l}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Terminal teaser */}
          <div className="mt-14 max-w-3xl">
            <div className="terminal-glow rounded-xl border overflow-hidden bg-[#0a0a0d]">
              <div className="flex items-center gap-2 border-b px-4 py-2.5">
                <span className="size-2.5 rounded-full bg-rose-500/70" />
                <span className="size-2.5 rounded-full bg-amber-500/70" />
                <span className="size-2.5 rounded-full bg-emerald-500/70" />
                <span className="ms-2 font-mono text-xs text-zinc-500 code-ltr">
                  {t.terminal.title}
                </span>
              </div>
              <div className="p-4 space-y-2 overflow-x-auto">
                <div className="flex">
                  <span className="w-8 select-none text-end font-mono text-xs text-zinc-600 pe-3">28</span>
                  <code className="font-mono text-[13px] whitespace-pre"><span className="text-cyan-400">u64</span> <span className="text-zinc-300">delta_exec;</span></code>
                </div>
                <div className="flex">
                  <span className="w-8 select-none text-end font-mono text-xs text-zinc-600 pe-3">29</span>
                  <code className="font-mono text-[13px] whitespace-pre text-zinc-300"> </code>
                </div>
                <div className="flex">
                  <span className="w-8 select-none text-end font-mono text-xs text-zinc-600 pe-3">30</span>
                  <code className="font-mono text-[13px] whitespace-pre"><span className="text-zinc-300">delta_exec = now - curr-&gt;exec_start;</span></code>
                </div>
                <div className="ps-11">
                  <div className="border-s-2 border-emerald-500/50 ps-3 rounded-e bg-emerald-500/[0.05] py-1.5 max-w-lg">
                    <p className="text-[13px] leading-6 text-zinc-400">
                      {t.terminal.note1}
                    </p>
                  </div>
                </div>
                <div className="flex">
                  <span className="w-8 select-none text-end font-mono text-xs text-zinc-600 pe-3">45</span>
                  <code className="font-mono text-[13px] whitespace-pre"><span className="text-zinc-300">curr-&gt;vruntime += </span><span className="text-sky-400">calc_delta_fair</span><span className="text-zinc-300">(delta_exec, curr);</span></code>
                </div>
                <div className="ps-11">
                  <div className="border-s-2 border-emerald-500/50 ps-3 rounded-e bg-emerald-500/[0.05] py-1.5 max-w-lg">
                    <p className="text-[13px] leading-6 text-zinc-400">
                      {t.terminal.note2}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 ps-11 pt-1">
                  <span className="font-mono text-emerald-500 text-sm">$</span>
                  <span className="caret inline-block h-4 w-2 bg-emerald-500/80" />
                  <span className="ps-3 font-mono text-xs text-zinc-600">
                    {t.terminal.footer}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subsystem grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">{t.grid.heading}</h2>
            <p className="text-sm text-muted-foreground mt-1">{t.grid.sub}</p>
          </div>
          <Badge variant="muted" className="font-mono hidden sm:flex">
            <Terminal /> {t.grid.sourcesBadge}
          </Badge>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {subsystems.map((s) => {
            const Icon = icons[s.icon] ?? BookOpen;
            const notes = s.functions.reduce(
              (acc, f) => acc + f.lines.filter((l) => l.note).length,
              0
            );
            return (
              <Link key={s.id} href={`/s/${s.id}`} className="group">
                <Card className="h-full gap-4 transition-all group-hover:border-emerald-500/40 group-hover:shadow-[0_0_24px_-12px_rgba(16,185,129,0.5)]">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <span className="flex size-9 items-center justify-center rounded-lg bg-emerald-500/10 ring-1 ring-emerald-500/25">
                        <Icon className="size-4.5 text-emerald-400" />
                      </span>
                      <Badge variant="muted" className="font-mono">
                        {s.functions.length} {t.grid.fnBadge}
                      </Badge>
                    </div>
                    <CardTitle className="mt-2 text-base">{s.name}</CardTitle>
                    <CardDescription className="line-clamp-2 min-h-10">
                      {s.tagline}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto">
                    <p className="text-xs text-muted-foreground font-mono code-ltr text-start">
                      {s.paths.join(" · ")}
                    </p>
                    <p className="text-xs text-emerald-500/80 mt-1.5 font-mono">
                      {notes} {t.grid.notesSuffix}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* How to read */}
      <section className="border-t bg-card/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
          <h2 className="text-2xl font-bold tracking-tight">{t.read.heading}</h2>
          <div className="grid gap-6 md:grid-cols-3 mt-8">
            {t.read.cards.map((x) => (
              <div key={x.n} className="rounded-xl border p-5">
                <span className="font-mono text-emerald-500 text-sm">{x.n}</span>
                <h3 className="font-semibold mt-2">{x.t}</h3>
                <p className="text-sm leading-6 text-muted-foreground mt-1.5">
                  {x.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
