"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Languages, Layers, ShieldCheck, GitFork } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { siteStats } from "@/data/kernel";
import { useLanguage } from "@/lib/i18n/language";
import { fmt } from "@/lib/i18n/ui";

const iconMap: Record<string, LucideIcon> = {
  shield: ShieldCheck,
  layers: Layers,
  fork: GitFork,
  lang: Languages,
};

export default function AboutPage() {
  const { t, subsystems, lang } = useLanguage();
  const stats = siteStats(subsystems);

  useEffect(() => {
    document.title = `${t.about.metaTitle} · kernel.walk`;
  }, [t.about.metaTitle, lang]);

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">{t.about.heading}</h1>
      <p className="mt-3 text-[15px] leading-7 text-zinc-300">
        {fmt(t.about.intro, {
          subsystems: stats.subsystems,
          functions: stats.functions,
          lines: stats.totalLines,
          annotated: stats.annotated,
        })}
      </p>

      <div className="grid gap-4 sm:grid-cols-2 mt-10">
        {t.about.cards.map((card) => {
          const Icon = iconMap[card.icon] ?? Layers;
          return (
            <div key={card.t} className="rounded-xl border p-5">
              <Icon className="size-5 text-emerald-400" />
              <h2 className="font-semibold mt-3">{card.t}</h2>
              <p className="text-sm leading-6 text-muted-foreground mt-1.5">
                {card.d}
              </p>
            </div>
          );
        })}
      </div>

      <Separator className="my-12" />

      <h2 className="text-2xl font-bold tracking-tight">{t.about.rtlHeading}</h2>

      <ol className="mt-6 space-y-4">
        {t.about.rtlSteps.map((step, i) => (
          <li key={step.t} className="flex gap-4">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 font-mono text-sm font-semibold text-emerald-400 ring-1 ring-emerald-500/25">
              {i + 1}
            </span>
            <div>
              <h3 className="font-semibold text-[15px]">{step.t}</h3>
              <p className="text-sm leading-6 text-muted-foreground mt-1">
                {step.d}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-10 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.05] p-5">
        <p className="text-sm leading-6 text-zinc-300">{t.about.tip}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          <Badge variant="success" className="font-mono">
            dir=&quot;rtl&quot; ready
          </Badge>
          <Badge variant="muted" className="font-mono">
            logical CSS properties
          </Badge>
          <Badge variant="muted" className="font-mono">
            EN / فارسی
          </Badge>
        </div>
      </div>

      <p className="text-sm text-muted-foreground mt-10">
        {t.about.ready}{" "}
        <Link href="/s/boot" className="text-emerald-400 hover:underline">
          {t.about.readyLink}
        </Link>
        .
      </p>
    </div>
  );
}
