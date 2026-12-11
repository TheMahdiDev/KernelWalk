"use client";

import Link from "next/link";
import { Code2, Cpu, ExternalLink, Globe, Send } from "lucide-react";

import { Separator } from "@/components/ui/separator";
import { useLanguage } from "@/lib/i18n/language";

export function SiteFooter() {
  const { t, subsystems } = useLanguage();

  return (
    <footer className="border-t mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-md bg-emerald-500/15 ring-1 ring-emerald-500/30">
                <Cpu className="size-4 text-emerald-400" />
              </span>
              <span className="font-semibold">kernel.walk</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-muted-foreground max-w-xs">
              {t.footer.tagline}
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold mb-3">{t.footer.subHeading}</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5">
              {subsystems.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/s/${s.id}`}
                    className="text-sm text-muted-foreground hover:text-emerald-400 transition-colors"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold mb-3">{t.footer.refHeading}</h3>
            <ul className="space-y-1.5">
              <li>
                <a
                  href="https://github.com/torvalds/linux/tree/v6.6"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-emerald-400 transition-colors"
                >
                  <ExternalLink className="size-3.5" /> torvalds/linux @ v6.6
                </a>
              </li>
              <li>
                <Link href="/versions" className="text-sm text-muted-foreground hover:text-emerald-400 transition-colors">
                  {t.footer.versionsLink}
                </Link>
              </li>
              <li>
                <Link href="/glossary" className="text-sm text-muted-foreground hover:text-emerald-400 transition-colors">
                  {t.footer.glossaryLink}
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-emerald-400 transition-colors">
                  {t.footer.aboutLink}
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <Separator className="my-6" />
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href="https://t.me/TheMahdiDev"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-emerald-400/90 hover:text-emerald-300 transition-colors"
            >
              <Send className="size-3.5" />
              {t.footer.credit}
              <span className="font-mono code-ltr" dir="ltr">
                t.me/TheMahdiDev
              </span>
            </a>
            <a
              href="https://github.com/TheMahdiDev"
              target="_blank"
              rel="noreferrer"
              aria-label={t.footer.githubLabel}
              className="inline-flex items-center gap-1.5 text-xs text-emerald-400/90 hover:text-emerald-300 transition-colors"
            >
              <Code2 className="size-3.5" />
              <span className="font-mono code-ltr" dir="ltr">
                github.com/TheMahdiDev
              </span>
            </a>
            <a
              href="https://themahdidev.vercel.app"
              target="_blank"
              rel="noreferrer"
              aria-label={t.footer.websiteLabel}
              className="inline-flex items-center gap-1.5 text-xs text-emerald-400/90 hover:text-emerald-300 transition-colors"
            >
              <Globe className="size-3.5" />
              <span className="font-mono code-ltr" dir="ltr">
                themahdidev.vercel.app
              </span>
            </a>
          </div>
          <p className="text-xs text-muted-foreground sm:ms-auto">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
