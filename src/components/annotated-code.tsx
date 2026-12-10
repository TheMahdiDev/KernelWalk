"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Eye, EyeOff, FileCode2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { highlightLines, TOKEN_CLASS } from "@/lib/highlight";
import { useLanguage } from "@/lib/i18n/language";
import { fmt } from "@/lib/i18n/ui";
import type { KernelFunction } from "@/data/kernel/types";

function CodeLine({ text }: { text: string }) {
  return (
    <code className="code-ltr text-[13px] leading-6 font-mono whitespace-pre">
      {text.replace(/\t/g, "    ") || " "}
    </code>
  );
}

export function RawCode({ fn }: { fn: KernelFunction }) {
  return (
    <div className="overflow-x-auto rounded-lg border bg-[#0a0a0d] py-3">
      <pre className="min-w-max px-4">
        {fn.lines.map((line, i) => (
          <div key={i} className="flex">
            <span className="w-10 shrink-0 select-none text-end text-zinc-600 text-[13px] leading-6 font-mono pe-3">
              {i + 1}
            </span>
            <CodeLine text={line.code} />
          </div>
        ))}
      </pre>
    </div>
  );
}

export function AnnotatedCode({ fn }: { fn: KernelFunction }) {
  const { t } = useLanguage();
  const [hideNotes, setHideNotes] = useState(false);
  const [copied, setCopied] = useState(false);
  const highlighted = useMemo(
    () => highlightLines(fn.lines.map((l) => l.code)),
    [fn]
  );

  const copy = async () => {
    const text = fn.lines.map((l) => l.code).join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  let noteCount = 0;

  return (
    <div className="rounded-lg border bg-[#0a0a0d]">
      <div className="flex items-center justify-between gap-2 border-b px-4 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <FileCode2 className="size-4 shrink-0 text-emerald-500" />
          <span className="code-ltr text-xs font-mono text-zinc-400 truncate">
            {fn.file}
          </span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setHideNotes((v) => !v)}
            title={hideNotes ? t.sub.showTitle : t.sub.hideTitle}
          >
            {hideNotes ? <Eye /> : <EyeOff />}
            <span className="hidden sm:inline">
              {hideNotes ? t.sub.notesHidden : t.sub.notesShown}
            </span>
          </Button>
          <Button variant="ghost" size="sm" onClick={copy} title={t.sub.copyTitle}>
            {copied ? <Check className="text-emerald-500" /> : <Copy />}
            <span className="hidden sm:inline">
              {copied ? t.sub.copied : t.sub.copy}
            </span>
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto py-3">
        <div className="min-w-max px-0">
          {fn.lines.map((line, i) => {
            if (line.note) noteCount++;
            const toks = highlighted[i];
            return (
              <div key={i}>
                <div
                  id={`L${i + 1}`}
                  className="group flex hover:bg-emerald-500/5"
                >
                  <span className="w-10 shrink-0 select-none text-end text-zinc-600 text-[13px] leading-6 font-mono pe-3 pt-0.5">
                    {i + 1}
                  </span>
                  <span
                    className={`code-ltr text-[13px] leading-6 font-mono whitespace-pre ${line.dim ? "opacity-40" : ""}`}
                  >
                    {toks.map((tok, j) => (
                      <span key={j} className={TOKEN_CLASS[tok.kind]}>
                        {tok.v.replace(/\t/g, "    ")}
                      </span>
                    ))}
                  </span>
                </div>
                {line.note && !hideNotes && (
                  <div className="flex ps-10 pe-4 w-full min-w-0">
                    <div className="mb-1.5 border-s-2 border-emerald-500/40 ps-3 py-1 rounded-e-md bg-emerald-500/[0.04] flex-1 min-w-0">
                      <p className="text-[13.5px] leading-6 text-zinc-400 max-w-[110ch]">
                        {line.note}
                      </p>
                    </div>
                  </div>
                )}

              </div>
            );
          })}
        </div>
      </div>

      <Separator />
      <div className="flex items-center justify-between px-4 py-2 text-xs text-zinc-500">
        <span>
          {fmt(t.sub.footerLeft, { lines: fn.lines.length, annotated: noteCount })}
        </span>
        <span className="font-mono">{t.sub.footerRight}</span>
      </div>
    </div>
  );
}

export function FunctionBlock({ fn, anchor }: { fn: KernelFunction; anchor: string }) {
  const { t } = useLanguage();

  return (
    <section id={anchor} className="scroll-mt-24">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-3">
        <h2 className="text-2xl font-bold tracking-tight font-mono code-ltr">
          <span className="text-emerald-500">›</span> {fn.name}
          <span className="text-zinc-500">()</span>
        </h2>
        <Badge variant="muted" className="font-mono">
          {fn.file}
        </Badge>
      </div>

      <p className="text-[15px] leading-7 text-zinc-300 mb-2 max-w-[72rem]">
        {fn.summary}
      </p>
      {fn.extra && (
        <p className="text-[15px] leading-7 text-zinc-400 mb-2 max-w-[72rem]">
          {fn.extra}
        </p>
      )}

      {fn.concepts && fn.concepts.length > 0 && (
        <div className="flex flex-wrap gap-2 my-4">
          {fn.concepts.map((c) => (
            <div
              key={c.term}
              className="rounded-lg border bg-muted/40 px-3 py-2 max-w-md"
            >
              <span className="font-mono text-xs font-semibold text-emerald-400">
                {c.term}
              </span>
              <p className="text-xs leading-5 text-zinc-400 mt-0.5">{c.def}</p>
            </div>
          ))}
        </div>
      )}

      <Tabs defaultValue="annotated" className="my-5 gap-3">
        <TabsList>
          <TabsTrigger value="annotated">{t.sub.tabsAnnotated}</TabsTrigger>
          <TabsTrigger value="raw">{t.sub.tabsRaw}</TabsTrigger>
        </TabsList>
        <TabsContent value="annotated">
          <AnnotatedCode fn={fn} />
        </TabsContent>
        <TabsContent value="raw">
          <RawCode fn={fn} />
        </TabsContent>
      </Tabs>

      {fn.takeaways && fn.takeaways.length > 0 && (
        <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/[0.04] p-4">
          <h3 className="text-sm font-semibold text-emerald-400 mb-2">
            {t.sub.takeaways}
          </h3>
          <ul className="space-y-1.5">
            {fn.takeaways.map((tk, i) => (
              <li key={i} className="text-sm leading-6 text-zinc-300 flex gap-2">
                <span className="text-emerald-500/70 select-none">▸</span>
                <span>{tk}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
