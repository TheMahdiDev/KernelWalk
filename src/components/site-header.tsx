"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Cpu, Languages, Menu, Search, X } from "lucide-react";

import { Input } from "@/components/ui/input";
import { useLanguage } from "@/lib/i18n/language";

function LangSwitch() {
  const { lang, setLang, t } = useLanguage();
  return (
    <div
      className="flex items-center gap-0.5 rounded-lg border bg-muted/40 p-0.5 shrink-0"
      role="group"
      aria-label={t.header.langLabel}
    >
      <Languages className="size-3.5 text-zinc-500 mx-1 hidden sm:block" aria-hidden />
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
          lang === "en"
            ? "bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/25"
            : "text-muted-foreground hover:text-foreground"
        }`}
        title="English"
        aria-pressed={lang === "en"}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("fa")}
        className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
          lang === "fa"
            ? "bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/25"
            : "text-muted-foreground hover:text-foreground"
        }`}
        title="فارسی"
        aria-pressed={lang === "fa"}
      >
        فارسی
      </button>
    </div>
  );
}

function SearchBox({
  inputRef,
  inputId,
  onNavigate,
}: {
  inputRef?: React.RefObject<HTMLInputElement | null>;
  inputId?: string;
  onNavigate?: () => void;
}) {
  const { t, subsystems, dir } = useLanguage();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("mousedown", onClick);
    return () => window.removeEventListener("mousedown", onClick);
  }, []);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return [];
    const fns = subsystems
      .flatMap((s) => s.functions.map((fn) => ({ subsystem: s, fn })))
      .filter(
        ({ fn }) =>
          fn.name.toLowerCase().includes(needle) ||
          fn.file.toLowerCase().includes(needle) ||
          fn.summary.toLowerCase().includes(needle)
      )
      .slice(0, 8);
    const subs = subsystems
      .filter((s) => s.name.toLowerCase().includes(needle))
      .slice(0, 4);
    return [
      ...subs.map((s) => ({
        href: `/s/${s.id}`,
        kind: "subsystem",
        title: s.name,
        sub: s.tagline,
      })),
      ...fns.map(({ subsystem, fn }) => ({
        href: `/s/${subsystem.id}#${fn.id}`,
        kind: "function",
        title: `${fn.name}()`,
        sub: fn.file,
      })),
    ];
  }, [q, subsystems]);

  return (
    <div className="relative w-full" ref={boxRef} dir={dir}>
      <Search className="absolute start-2.5 top-1/2 -translate-y-1/2 size-4 text-zinc-500 pointer-events-none" />
      <Input
        ref={inputRef}
        id={inputId}
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        placeholder={t.search.placeholder}
        className="ps-8 pe-10 h-9 font-mono text-xs w-full"
        aria-label={t.search.placeholder}
      />
      {open && q && (
        <div className="absolute top-full mt-2 w-full min-w-72 rounded-xl border bg-popover shadow-xl overflow-hidden z-50">
          {results.length === 0 ? (
            <p className="px-4 py-3 text-sm text-muted-foreground">
              {t.search.noResults(q)}
            </p>
          ) : (
            <ul className="max-h-96 overflow-y-auto py-1">
              {results.map((r) => (
                <li key={r.href + r.title}>
                  <Link
                    href={r.href}
                    onClick={() => {
                      setOpen(false);
                      setQ("");
                      onNavigate?.();
                    }}
                    className="flex items-center gap-3 px-4 py-2 hover:bg-accent"
                  >
                    {r.kind === "subsystem" ? (
                      <BookOpen className="size-4 text-emerald-500 shrink-0" />
                    ) : (
                      <span className="font-mono text-xs text-emerald-500 shrink-0">
                        fn
                      </span>
                    )}
                    <span className="min-w-0">
                      <span className="block text-sm font-medium truncate">
                        {r.title}
                      </span>
                      <span className="block text-xs text-muted-foreground truncate">
                        {r.sub}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Global "/" shortcut focuses the desktop search; Escape closes the menu.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "/" && document.activeElement?.tagName !== "INPUT") {
        e.preventDefault();
        if (window.innerWidth >= 1024) {
          document.getElementById("desktop-search-input")?.focus();
        } else {
          setMenuOpen(true);
          setTimeout(() => inputRef.current?.focus(), 50);
        }
      }
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const navItems = [
    { href: "/", label: t.nav.home, active: pathname === "/" },
    { href: "/s/boot", label: t.nav.code, active: pathname.startsWith("/s") },
    { href: "/glossary", label: t.nav.glossary, active: pathname === "/glossary" },
    { href: "/versions", label: t.nav.versions, active: pathname === "/versions" },
    { href: "/about", label: t.nav.about, active: pathname === "/about" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
      {/* main bar */}
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-2 sm:gap-3 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <span className="flex size-8 items-center justify-center rounded-md bg-emerald-500/15 ring-1 ring-emerald-500/30">
            <Cpu className="size-4.5 text-emerald-400" />
          </span>
          <span className="font-semibold tracking-tight hidden sm:block">
            kernel<span className="text-emerald-500">.walk</span>
          </span>
        </Link>

        {/* desktop nav */}
        <nav className="hidden lg:flex items-center gap-1 text-sm ms-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-md px-2.5 py-1.5 text-sm transition-colors ${
                item.active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* language switch — always visible, both on desktop and mobile */}
        <div className="ms-auto lg:ms-0">
          <LangSwitch />
        </div>

        {/* desktop search */}
        <div className="hidden lg:block ms-auto w-56 xl:w-72">
          <SearchBox inputId="desktop-search-input" />
        </div>

        {/* hamburger — mobile / tablet only */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="lg:hidden inline-flex size-9 shrink-0 items-center justify-center rounded-md border bg-muted/40 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          aria-label={t.header.menu}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="size-4.5" /> : <Menu className="size-4.5" />}
        </button>
      </div>

      {/* mobile panel */}
      {menuOpen && (
        <div className="lg:hidden border-t bg-background/95 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-3 space-y-3">
            <SearchBox inputRef={inputRef} />
            <nav className="flex flex-col -mx-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-md px-3 py-2.5 text-sm transition-colors ${
                    item.active
                      ? "bg-emerald-500/10 text-emerald-400"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
