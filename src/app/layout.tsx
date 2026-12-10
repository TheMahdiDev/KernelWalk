import type { Metadata } from "next";
import { Geist, Geist_Mono, Vazirmatn } from "next/font/google";
import "./globals.css";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { LanguageProvider } from "@/lib/i18n/language";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic"],
});

export const metadata: Metadata = {
  title: {
    default: "kernel.walk — the Linux kernel, line by line",
    template: "%s · kernel.walk",
  },
  description:
    "A complete line-by-line walkthrough of the Linux 6.6 kernel source, in English and Persian (فارسی): boot, fork, scheduler, memory management, syscalls, interrupts, VFS and locking — verbatim code with in-place annotations. Plus a kernel version guide (mainline, stable, LTS, linux-lts, RT, zen).",
};

/**
 * Applies the persisted language before first paint so there is no
 * LTR/RTL flash when the visitor chose the Persian edition.
 */
const langInitScript = `
try {
  var l = localStorage.getItem("kw.lang");
  if (l !== "fa" && l !== "en") {
    l = (navigator.language || "").toLowerCase().indexOf("fa") === 0 ? "fa" : "en";
  }
  document.documentElement.lang = l;
  document.documentElement.dir = l === "fa" ? "rtl" : "ltr";
} catch (e) {}
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${vazirmatn.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: langInitScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <LanguageProvider>
          <ScrollProgress />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
