"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import {
  Activity,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  GitBranch,
  Lock,
  MemoryStick,
  DoorOpen,
  FolderOpen,
  Power,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { FunctionBlock } from "@/components/annotated-code";
import { useLanguage } from "@/lib/i18n/language";
import { fmt } from "@/lib/i18n/ui";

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

export default function SubsystemPage() {
  const params = useParams() as { id?: string };
  const id = params?.id ?? "";
  const { t, subsystems, dir, lang } = useLanguage();
  const sub = subsystems.find((s) => s.id === id);
  const Chevron = dir === "rtl" ? ChevronLeft : ChevronRight;

  useEffect(() => {
    if (sub) document.title = `${sub.name} · kernel.walk`;
  }, [sub?.name, lang]);

  if (!sub) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <p className="font-mono text-7xl text-zinc-700">404</p>
        <p className="mt-4 font-mono text-sm text-zinc-500 code-ltr">/s/{id}</p>
        <Link
          href="/"
          className="mt-6 inline-block text-emerald-400 hover:underline"
        >
          ← {t.sub.breadcrumbHome}
        </Link>
      </div>
    );
  }

  const Icon = icons[sub.icon] ?? BookOpen;
  const index = subsystems.findIndex((s) => s.id === id);
  const next = subsystems[(index + 1) % subsystems.length];
  const notes = sub.functions.reduce(
    (acc, f) => acc + f.lines.filter((l) => l.note).length,
    0
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      {/* breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-muted-foreground mb-6">
        <Link href="/" className="hover:text-emerald-400 transition-colors">
          {t.sub.breadcrumbHome}
        </Link>
        <Chevron className="size-3.5" />
        <span className="text-foreground">{sub.name}</span>
      </nav>

      {/* mobile subsystem switcher — replaces the desktop sidebar below lg */}
      <div
        className="lg:hidden -mx-4 sm:-mx-6 px-4 sm:px-6 mb-6 overflow-x-auto"
        style={{ scrollbarWidth: "none" }}
      >
        <div className="flex gap-1.5 w-max pb-1">
          {subsystems.map((s) => {
            const SIcon = icons[s.icon] ?? BookOpen;
            const active = s.id === sub.id;
            return (
              <Link
                key={s.id}
                href={`/s/${s.id}`}
                className={`flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs transition-colors ${
                  active
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                }`}
              >
                <SIcon className="size-3.5 shrink-0" />
                {s.name}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
        {/* side navigation */}
        <aside className="hidden lg:block">
          <div className="sticky top-20 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                {t.sub.sideSubsystems}
              </p>
              <ul className="space-y-0.5">
                {subsystems.map((s) => {
                  const SIcon = icons[s.icon] ?? BookOpen;
                  const active = s.id === sub.id;
                  return (
                    <li key={s.id}>
                      <Link
                        href={`/s/${s.id}`}
                        className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors ${
                          active
                            ? "bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20"
                            : "text-muted-foreground hover:text-foreground hover:bg-accent"
                        }`}
                      >
                        <SIcon className="size-3.5 shrink-0" />
                        <span className="truncate">{s.name}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
            <Separator />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                {t.sub.sideOnPage}
              </p>
              <ul className="space-y-0.5">
                {sub.functions.map((f) => (
                  <li key={f.id}>
                    <a
                      href={`#${f.id}`}
                      className="block rounded-md px-2 py-1.5 font-mono text-xs text-muted-foreground hover:text-emerald-400 hover:bg-accent transition-colors code-ltr text-start"
                    >
                      {f.name}()
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        {/* content */}
        <article className="min-w-0">
          <div className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 ring-1 ring-emerald-500/25">
              <Icon className="size-5 text-emerald-400" />
            </span>
            <div className="min-w-0">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight break-words">
                {sub.name}
              </h1>
              <p className="text-sm text-muted-foreground">{sub.tagline}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            <Badge variant="success" className="font-mono">
              {sub.version}
            </Badge>
            {sub.paths.map((p) => (
              <Badge key={p} variant="muted" className="font-mono code-ltr">
                {p}
              </Badge>
            ))}
            <Badge variant="muted" className="font-mono">
              {fmt(t.sub.notesBadge, { n: notes })}
            </Badge>
          </div>

          <div className="mt-6 space-y-3 max-w-[72rem]">
            {sub.overview.map((p, i) => (
              <p key={i} className="text-[15px] leading-7 text-zinc-300">
                {p}
              </p>
            ))}
          </div>

          {sub.structures && sub.structures.length > 0 && (
            <div className="mt-8">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                {t.sub.keyStructures}
              </h2>
              <div className="grid gap-2 sm:grid-cols-3 max-w-[72rem]">
                {sub.structures.map((s) => (
                  <div
                    key={s.term}
                    className="rounded-lg border bg-card p-3.5"
                  >
                    <span className="font-mono text-sm font-semibold text-emerald-400 code-ltr block">
                      {s.term}
                    </span>
                    <p className="text-xs leading-5 text-muted-foreground mt-1.5">
                      {s.def}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <Separator className="my-10" />

          <div className="space-y-16">
            {sub.functions.map((f) => (
              <FunctionBlock key={f.id} fn={f} anchor={f.id} />
            ))}
          </div>

          {/* next subsystem */}
          <div className="mt-16">
            <Link
              href={`/s/${next.id}`}
              className="group flex items-center justify-between gap-4 rounded-xl border p-5 transition-colors hover:border-emerald-500/40"
            >
              <div>
                <p className="text-xs text-muted-foreground">{t.sub.nextLabel}</p>
                <p className="text-lg font-semibold mt-0.5 group-hover:text-emerald-400 transition-colors">
                  {next.name}
                </p>
                <p className="text-sm text-muted-foreground mt-0.5">
                  {next.tagline}
                </p>
              </div>
              <Chevron className="size-5 text-emerald-500 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
