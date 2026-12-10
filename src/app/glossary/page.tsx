"use client";

import { useEffect } from "react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/lib/i18n/language";

export default function GlossaryPage() {
  const { t, glossary, lang } = useLanguage();
  const tags = [...new Set(glossary.map((g) => g.tag))];

  useEffect(() => {
    document.title = `${t.glossary.metaTitle} · kernel.walk`;
  }, [t.glossary.metaTitle, lang]);

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">{t.glossary.heading}</h1>
      <p className="mt-2 text-muted-foreground">{t.glossary.sub}</p>

      <div className="flex flex-wrap gap-2 mt-6">
        {tags.map((tag) => (
          <Badge key={tag} variant="muted" className="font-mono">
            {tag}
          </Badge>
        ))}
      </div>

      <Accordion type="single" collapsible className="mt-8">
        {glossary.map((g, i) => (
          <AccordionItem key={g.term} value={`item-${i}`}>
            <AccordionTrigger className="gap-4">
              <span className="flex items-baseline gap-3 min-w-0">
                <span className="font-mono font-semibold text-emerald-400 text-[15px] code-ltr">
                  {g.term}
                </span>
                <Badge variant="muted" className="font-mono text-[10px]">
                  {g.tag}
                </Badge>
              </span>
            </AccordionTrigger>
            <AccordionContent>
              <p className="text-sm leading-6 text-zinc-300 max-w-2xl">{g.def}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
