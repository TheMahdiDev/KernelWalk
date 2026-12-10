// UI strings for both editions. Keys are shared; values are per language.
// Kernel identifiers, file paths and code stay in Latin script inside Persian text.

export type Lang = "en" | "fa";

export const LANGS: Lang[] = ["en", "fa"];

export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
}

const en = {
  langName: "English",
  otherLangName: "فارسی",
  header: {
    menu: "Menu",
    langLabel: "Language",
  },
  nav: {
    home: "Home",
    code: "Code",
    glossary: "Glossary",
    versions: "Versions",
    about: "About",
  },
  search: {
    placeholder: "Search functions…  /",
    noResults: (q: string) => `No matches for “${q}”.`,
  },
  hero: {
    badge: "Linux 6.6 LTS · verbatim source · line-by-line",
    titleA: "Read the Linux kernel",
    titleAccent: "line by line",
    titleB: ".",
    descA:
      "Not summaries. Not diagrams. The actual source of",
    names: ["start_kernel()", "fork()", "__schedule()"],
    descB:
      "the page fault path, syscall entry, interrupt dispatch and more — quoted verbatim from v6.6 with an explanation attached to every single line.",
    ctaStart: "Start at",
    ctaHow: "How this is built",
    ctaVersions: "Which kernel version?",
    stats: {
      subsystems: "subsystems",
      functions: "functions",
      sourceLines: "source lines",
      annotated: "lines annotated",
    },
  },
  terminal: {
    title: "kernel/sched/fair.c — update_curr()",
    note1:
      "How long has this entity run since the last update? This is the raw material of all fair scheduling.",
    note2:
      "THE fair-scheduling line: weight-normalize the runtime. This one arithmetic trick is all of CFS fairness.",
    footer: "every line explained — click a subsystem below",
  },
  grid: {
    heading: "Eight subsystems",
    sub: "The paths a Linux machine executes every single second.",
    sourcesBadge: "v6.6 sources",
    fnBadge: "fn",
    notesSuffix: "line notes →",
  },
  read: {
    heading: "How to read this site",
    cards: [
      {
        n: "01",
        t: "Follow the boot order",
        d: "Start with start_kernel() and rest_init() — they show which subsystem depends on which, and why init is PID 1 while kthreadd is PID 2.",
      },
      {
        n: "02",
        t: "Trace one syscall end-to-end",
        d: "Follow read(): syscall entry → do_syscall_64() → ksys_read() → vfs_read() → the filesystem's read_iter. One path touches five subsystems.",
      },
      {
        n: "03",
        t: "Compare the two lock philosophies",
        d: "Read __mutex_lock_common() (writers pay for fairness) next to rcu_read_lock() (readers pay nothing). Together they cover kernel synchronization design.",
      },
    ],
  },
  sub: {
    breadcrumbHome: "Home",
    sideSubsystems: "Subsystems",
    sideOnPage: "On this page",
    notesBadge: "{n} line notes",
    keyStructures: "Key structures",
    tabsAnnotated: "Annotated",
    tabsRaw: "Raw source",
    takeaways: "Key takeaways",
    nextLabel: "Next subsystem",
    notesShown: "Notes shown",
    notesHidden: "Notes hidden",
    copy: "Copy",
    copied: "Copied",
    copyTitle: "Copy source",
    showTitle: "Show line notes",
    hideTitle: "Hide line notes",
    footerLeft: "{lines} lines · {annotated} annotated",
    footerRight: "Linux 6.6 · verbatim excerpts",
  },
  glossary: {
    heading: "Glossary",
    sub: "Every term referenced across the walkthroughs, in one place.",
    metaTitle: "Glossary",
  },
  versions: {
    metaTitle: "Kernel versions",
    heading: "Which Linux kernel should you run?",
    sub: "mainline, stable, longterm (LTS), linux-lts, -rt, -zen… — what each channel is, and what it has MORE of. Data from kernel.org, checked December 2026.",
    asOf: "Snapshot: December 2026",
    channelsTitle: "The release channels on kernel.org",
    channelsSub:
      "Every kernel version number you see is one of these five things. The branch type matters more than the number.",
    tableTitle: "What each one has MORE of",
    tableSub: "Compare before you pick — “more new” and “more safe” are opposites by construction.",
    distroTitle: "Distro packages & community kernels",
    distroSub:
      "On top of kernel.org branches, distros ship packages and projects ship tuned kernels. Here is what each adds over the plain kernel.",
    pickTitle: "Rule of thumb",
    readingNote:
      "This site annotates v6.6 — a longterm branch maintained until Dec 2027. Almost every line you read here is identical in 6.1 → 7.x; the big visible change since 6.6 was the RT (real-time) preemption model becoming built-in in 6.12 and the continued evolution of the fair scheduler (EEVDF).",
    channels: [
      {
        key: "mainline",
        name: "mainline",
        version: "7.4-rc6 → 7.4",
        who: "Linus Torvalds",
        cadence: "A new release every 9–10 weeks: a 2-week merge window, then 7–8 release candidates (rc1…rc8), then the final tag.",
        moreTitle: "Has more of",
        more: [
          "New features and brand-new subsystems — everything lands here first",
          "Newest hardware support (new CPUs, GPUs, laptops, phones)",
          "The largest churn: ~15k commits per release",
        ],
        lessTitle: "Cost",
        less: "The shortest support life: each series becomes “stable” and is maintained only ~3 months. Not what you want on a server you never touch.",
      },
      {
        key: "stable",
        name: "stable",
        version: "7.3.8 (latest)",
        who: "Greg Kroah-Hartman & Sasha Levin (stable team)",
        cadence: "Bug-fix-only branches cut from each mainline release. Releases roughly weekly, numbered 7.3.1, 7.3.2…",
        moreTitle: "Has more of",
        more: [
          "Safe, reviewed bug fixes backported from mainline",
          "Security (CVE) fixes — most distro updates come from here",
          "New device IDs / quirks added to existing drivers",
        ],
        lessTitle: "Cost",
        less: "Zero new features, ever. The rules are strict: fixes must be already in mainline, small (<100 lines) and obviously correct.",
      },
      {
        key: "lts",
        name: "longterm / LTS",
        version: "6.18 · 6.12 · 6.6 · 6.1",
        who: "Greg Kroah-Hartman & Sasha Levin",
        cadence: "One stable series per year is chosen for long-term maintenance: standard 2 years, extended by the CIP project up to 6–10 years (6.12 has a 10-year track).",
        moreTitle: "Has more of",
        more: [
          "Years of backported fixes: 6.18 & 6.12 run to Dec 2028, 6.6 & 6.1 to Dec 2027",
          "A frozen driver/base ABI inside the branch — out-of-tree modules keep compiling",
          "Enterprise certification targets (SLES, RHEL, Ubuntu LTS base it on these)",
        ],
        lessTitle: "Cost",
        less: "The newest hardware released after the branch was cut may not be supported without extra work.",
      },
      {
        key: "next",
        name: "linux-next",
        version: "integration tree",
        who: "Stephen Rothwell",
        cadence: "Rebuilt daily from every subsystem maintainer's tree. It is the dry-run of the next merge window.",
        moreTitle: "Has more of",
        more: [
          "The future: everything that will (probably) be in mainline +1",
          "Early warning for breakage before it reaches a release",
        ],
        lessTitle: "Cost",
        less: "It can break any day. For kernel developers and CI, not for daily machines.",
      },
    ],
    table: {
      head: ["Channel", "New features", "Bug/CVE fixes", "Support life", "Risk", "Best for"],
      rows: [
        ["mainline (7.4)", "All", "Becomes stable soon", "~3 months after release", "Medium", "New hardware, enthusiasts, kernel devs"],
        ["stable (7.3.y)", "None", "Continuous", "~3 months", "Low", "Desktops that want recent kernels + fixes"],
        ["longterm 6.18 / 6.12", "Frozen", "Years of backports", "2–10 years", "Lowest", "Servers, embedded, production"],
        ["Arch linux-lts (6.18.y)", "Frozen LTS", "Same as longterm", "Dec 2028", "Lowest", "Arch machines that must not surprise you"],
        ["PREEMPT_RT (in-kernel since 6.12)", "Same as base", "Same as base", "Follows base branch", "Low", "Audio production, robotics, industrial control"],
        ["linux-zen / XanMod / Liquorix", "Desktop tuning", "Follows recent stable", "Rolling", "Low–medium", "Smooth desktop, gaming, low input latency"],
        ["linux-hardened", "Hardening config", "Follows recent stable", "Rolling", "Low", "Security-focused machines"],
        ["linux-next", "Everything upcoming", "None", "None", "Highest", "Testing the future, CI"],
      ],
    },
    distros: [
      {
        key: "archlinux",
        name: "Arch linux",
        tag: "package",
        desc: "Arch's main kernel package tracks the newest mainline release almost immediately.",
        more: "More: latest features, latest hardware support, fresh releases within days.",
      },
      {
        key: "archlts",
        name: "Arch linux-lts",
        tag: "package",
        desc: "The LTS-flavored package. It follows one kernel.org longterm branch — today 6.18.67 (it moved up from 6.12 in late 2026).",
        more: "More: a branch maintained until Dec 2028, fewer update surprises, longer rebuild windows — at the cost of missing brand-new hardware drivers.",
      },
      {
        key: "rt",
        name: "PREEMPT_RT (real-time)",
        tag: "config",
        desc: "Since kernel 6.12, real-time preemption is merged into mainline: enable CONFIG_PREEMPT_RT. Before 6.12 it lived as an out-of-tree patch stack.",
        more: "More: bounded scheduling latency (deterministic wake-up), threaded IRQ handlers by default. It adds no features — it trades average throughput for worst-case latency.",
      },
      {
        key: "zen",
        name: "linux-zen",
        tag: "desktop",
        desc: "Arch's desktop-tuned kernel: BFQ I/O scheduler by default, TCP BBRv3, x86_64 advanced instruction-set build, and parts of the Clear Linux patchset.",
        more: "More: interactive smoothness and lower input latency under load; tunings that upstream considers too opinionated.",
      },
      {
        key: "xanmod",
        name: "XanMod",
        tag: "desktop",
        desc: "Prebuilt general-purpose kernels with custom settings, compiled per microarchitecture (x86-64-v2 / v3 / v4), plus RT and LTS variants.",
        more: "More: compiler-level optimization for your CPU generation, extra desktop/gaming tuning, convenient prebuilt packages.",
      },
      {
        key: "liquorix",
        name: "Liquorix",
        tag: "desktop",
        desc: "The zen patchset with a Debian-focused, interactive-desktop configuration.",
        more: "More: aggressive responsiveness defaults for Debian/Ubuntu users.",
      },
      {
        key: "hardened",
        name: "linux-hardened",
        tag: "security",
        desc: "Arch package built on the Kernel Self-Protection Project recommendations.",
        more: "More: locked-down sysctls, stricter memory protections, reduced attack surface — at a small performance cost.",
      },
      {
        key: "ubuntu",
        name: "Ubuntu GA vs HWE",
        tag: "package",
        desc: "Ubuntu LTS releases ship a GA (General Availability) kernel frozen at one major version, and a HWE (Hardware Enablement) kernel that rolls newer series onto the older release.",
        more: "More in HWE: support for hardware that appeared after the release; more in GA: absolute predictability.",
      },
    ],
    pick: [
      { if: "Workstation / gaming / newest laptop", then: "Newest stable (or zen/XanMod if you want extra desktop tuning)." },
      { if: "Server, NAS, production", then: "The newest longterm (6.18.y) or your distro's LTS package." },
      { if: "Audio production, CNC, robotics", then: "A kernel with CONFIG_PREEMPT_RT (built-in since 6.12)." },
      { if: "Learning kernel internals", then: "Read this site on 6.6, build mainline for experiments — the fundamentals barely change." },
    ],
    links: [
      { label: "kernel.org release map", href: "https://www.kernel.org/category/releases.html" },
      { label: "endoflife.date/linux", href: "https://endoflife.date/linux" },
      { label: "ArchWiki: Kernel", href: "https://wiki.archlinux.org/title/Kernel" },
      { label: "XanMod", href: "https://xanmod.org" },
      { label: "Liquorix", href: "https://liquorix.net" },
    ],
  },
  about: {
    metaTitle: "About",
    heading: "About kernel.walk",
    intro:
      "This site is a curated, line-by-line reading of the Linux kernel. It currently covers {subsystems} subsystems, {functions} functions and {lines} source lines with {annotated} per-line explanations. It is not a mirror of all 30+ million lines of the kernel — it is a structured path through the code that runs on every machine every second.",
    cards: [
      {
        icon: "shield",
        t: "Verbatim accuracy",
        d: "Every code line is copied from the exact v6.6 tree of torvalds/linux. Where functions are long, a shortened excerpt keeps the flow readable and the omission is marked with a dimmed … line — never silently.",
      },
      {
        icon: "layers",
        t: "Two complete editions: English & فارسی",
        d: "All prose exists twice — in src/data/kernel/ (English) and src/data/kernel-fa/ (Persian). The code lines themselves are shared byte-for-byte; the toggle in the header switches every UI string, direction (LTR/RTL) and annotation language. The Persian edition keeps kernel identifiers in Latin script, the way Persian technical literature does.",
      },
      {
        icon: "fork",
        t: "How to extend",
        d: "Create a new file exporting a Subsystem object, add it to src/data/kernel/index.ts (and kernel-fa), and optionally register its icon. Each line is { code, note } — the note renders directly under the line it explains.",
      },
      {
        icon: "lang",
        t: "Built for the Rust port",
        d: "The UI is a thin client over typed data files, and the syntax highlighter (src/lib/highlight.ts) is dependency-free. That is deliberate: the same JSON-ish data can drive a Leptos/Yew/WASM front-end, or a Rust backend serving it — the content model survives the rewrite.",
      },
    ],
    rtlHeading: "How the bilingual toggle works",
    rtlSteps: [
      { t: "One provider", d: "A client-side LanguageProvider stores your choice in localStorage, then sets <html lang> and <html dir>. Persian flips the whole layout to RTL instantly — no page reload." },
      { t: "Logical CSS everywhere", d: "The layout never uses left/right utilities — only ms-, me-, ps-, pe-, start-, end-. RTL is therefore a property flip, not a stylesheet rewrite." },
      { t: "Code stays LTR", d: "Code lines and line numbers are locked to LTR even in the Persian edition, so indentation and syntax highlighting stay correct. Only the prose (notes) follows the page direction." },
      { t: "Fonts", d: "English uses Geist; Persian switches to Vazirmatn for UI text while code keeps the monospace stack. Both are loaded by next/font with zero layout shift." },
    ],
    tip:
      "Tip: to add a third language, duplicate src/data/kernel/ into src/data/kernel-xx/, translate the prose fields only, add a UI dictionary entry, and extend the Lang union — the UI code does not change.",
    ready: "Ready to explore?",
    readyLink: "Start with the boot sequence",
  },
  footer: {
    tagline: "A line-by-line reading of the Linux 6.6 kernel: verbatim source, annotated in place, organized by subsystem — in English and Persian.",
    subHeading: "Subsystems",
    refHeading: "Reference",
    versionsLink: "Kernel versions explained",
    glossaryLink: "Glossary of kernel terms",
    aboutLink: "About & methodology",
    credit: "Built by Mahdi Velayati",
    copyright:
      "Source code excerpts are © Linus Torvalds and contributors, GPLv2 — quoted here for education. Annotations and site design are free to reuse.",
  },
};

const fa: typeof en = {
  langName: "فارسی",
  otherLangName: "English",
  header: {
    menu: "منو",
    langLabel: "زبان",
  },
  nav: {
    home: "خانه",
    code: "کد",
    glossary: "واژه‌نامه",
    versions: "نسخه‌ها",
    about: "درباره",
  },
  search: {
    placeholder: "جست‌وجوی توابع…  /",
    noResults: (q: string) => `نتیجه‌ای برای «${q}» پیدا نشد.`,
  },
  hero: {
    badge: "لینوکس ۶.۶ LTS · سورس مو‌به‌مو · تفسیر خط‌به‌خط",
    titleA: "کرنل لینوکس را",
    titleAccent: "خط‌به‌خط بخوانید",
    titleB: ".",
    descA: "نه خلاصه، نه نمودار؛ سورس واقعِ",
    names: ["start_kernel()", "fork()", "__schedule()"],
    descB:
      "مسیر خطای صفحه، ورود سیستم‌کال‌ها، توزیع وقفه‌ها و بیشتر — عیناً از درخت v6.6 نقل شده و برای تک‌تک خطوط، توضیح اختصاصی نوشته‌ایم.",
    ctaStart: "شروع از",
    ctaHow: "این چطور ساخته شده؟",
    ctaVersions: "کدام نسخهٔ کرنل؟",
    stats: {
      subsystems: "زیرسیستم",
      functions: "تابع",
      sourceLines: "خط سورس",
      annotated: "خط با تفسیر",
    },
  },
  terminal: {
    title: "kernel/sched/fair.c — update_curr()",
    note1:
      "این موجودیت از آخرین به‌روزرسانی چقدر اجرا شده؟ این، مادهٔ خام همهٔ زمان‌بندی منصفانه است.",
    note2:
      "خطِ اصلی زمان‌بندی منصفانه: نرمال‌سازی زمان اجرا بر اساس وزن. همین یک ترفند محاسباتی، تمام انصافِ CFS است.",
    footer: "تک‌تک خطوط تفسیر شده‌اند — یک زیرسیستم را از پایین انتخاب کنید",
  },
  grid: {
    heading: "هشت زیرسیستم",
    sub: "مسیرهایی که یک ماشین لینوکسی هر ثانیه از آن‌ها می‌گذرد.",
    sourcesBadge: "سورس‌های v6.6",
    fnBadge: "تابع",
    notesSuffix: "خط با تفسیر →",
  },
  read: {
    heading: "چطور این سایت را بخوانیم؟",
    cards: [
      {
        n: "۰۱",
        t: "به ترتیب بوت جلو بروید",
        d: "با start_kernel() و rest_init() شروع کنید — نشان می‌دهند کدام زیرسیستم به کدام وابسته است و چرا init پی‌آی‌دی ۱ است و kthreadd پی‌آی‌دی ۲.",
      },
      {
        n: "۰۲",
        t: "یک سیستم‌کال را سر‌تا‌سر دنبال کنید",
        d: "read() را دنبال کنید: ورود سیستم‌کال → do_syscall_64() → ksys_read() → vfs_read() → read_iter فایل‌سیستم. یک مسیر، پنج زیرسیستم.",
      },
      {
        n: "۰۳",
        t: "دو فلسفهٔ قفل را مقایسه کنید",
        d: "__mutex_lock_common() را (که نویسنده‌ها هزینهٔ انصاف را می‌دهند) کنار rcu_read_lock() بخوانید (که خواننده‌ها هیچ نفقهای نمی‌دهند). با هم، طراحی همگام‌سازی کرنل را پوشش می‌دهند.",
      },
    ],
  },
  sub: {
    breadcrumbHome: "خانه",
    sideSubsystems: "زیرسیستم‌ها",
    sideOnPage: "در این صفحه",
    notesBadge: "{n} خط تفسیر",
    keyStructures: "ساختارهای کلیدی",
    tabsAnnotated: "با تفسیر",
    tabsRaw: "سورس خام",
    takeaways: "نکات کلیدی",
    nextLabel: "زیرسیستم بعدی",
    notesShown: "تفسیرها نمایش داده می‌شوند",
    notesHidden: "تفسیرها پنهان شدند",
    copy: "کپی",
    copied: "کپی شد",
    copyTitle: "کپی سورس",
    showTitle: "نمایش تفسیر خطوط",
    hideTitle: "پنهان‌کردن تفسیر خطوط",
    footerLeft: "{lines} خط · {annotated} تفسیر شده",
    footerRight: "لینوکس ۶.۶ · نقل عیناً",
  },
  glossary: {
    heading: "واژه‌نامه",
    sub: "همهٔ اصطلاحاتی که در تفسیرها به آن‌ها اشاره شده، یک‌جا.",
    metaTitle: "واژه‌نامه",
  },
  versions: {
    metaTitle: "نسخه‌های کرنل",
    heading: "کدام نسخهٔ کرنل لینوکس را اجرا کنیم؟",
    sub: "mainline، stable، longterm (LTS)، linux-lts، ‎-rt، ‎-zen و… — هر کدام چه هستند و «بیشتر» چه چیزی دارند. داده‌ها از kernel.org، بررسی‌شده در دسامبر ۲۰۲۶.",
    asOf: "عکس‌الوضع: دسامبر ۲۰۲۶",
    channelsTitle: "کانال‌های انتشار در kernel.org",
    channelsSub:
      "هر شمارهٔ نسخه‌ای که می‌بینید یکی از همین پنج چیز است. نوع شاخه مهم‌تر از خودِ شماره است.",
    tableTitle: "هر کدام «بیشتر» چه دارند؟",
    tableSub: "قبل از انتخاب مقایسه کنید — «بیشتر بودنِ جدید» و «بیشتر بودنِ امن» دقیقاً برعکسِ هم‌اند.",
    distroTitle: "بسته‌های توزیع‌ها و کرنل‌های جامعه",
    distroSub:
      "روی شاخه‌های kernel.org، توزیع‌ها بسته می‌سازند و پروژه‌ها کرنل‌های تنظیم‌شده منتشر می‌کنند. این‌ها چه چیزی به کرنل خام اضافه می‌کنند؟",
    pickTitle: "قانون سرانگشتی",
    readingNote:
      "این سایت نسخهٔ v6.6 را تفسیر می‌کند — یک شاخهٔ longterm که تا دسامبر ۲۰۲۷ پشتیبانی می‌شود. تقریباً همهٔ خط‌هایی که اینجا می‌خوانید در ۶.۱ تا ۷.x هم عیناً همین است؛ بزرگ‌ترین تغییرِ دیده‌شده از ۶.۶ به بعد، ساخته‌شدن مدل پیش‌دستی زمان‌واقعی (RT) در خود کرنل از نسخهٔ ۶.۱۲ و ادامهٔ تکامل زمان‌بند منصفانه (EEVDF) بوده است.",
    channels: [
      {
        key: "mainline",
        name: "mainline",
        version: "7.4-rc6 → 7.4",
        who: "لینوس توروالدز",
        cadence: "هر ۹ تا ۱۰ هفته یک انتشار جدید: دو هفته پنجرهٔ ادغام، بعد ۷ تا ۸ نسخهٔ نامزد (rc1 تا rc8)، و در نهایت تگ نهایی.",
        moreTitle: "بیشتر دارد",
        more: [
          "امکانات جدید و زیرسیستم‌های کاملاً تازه — همه‌چیز اول اینجا فرود می‌آید",
          "جدیدترین پشتیبانی سخت‌افزار (پردازنده‌ها، GPUها، لپ‌تاپ‌ها و موبایل‌های جدید)",
          "بیشترین حجم تغییر: حدود ۱۵ هزار کامیت در هر انتشار",
        ],
        lessTitle: "هزینه",
        less: "کوتاه‌ترین عمر پشتیبانی: هر سری بعد از انتشار فقط حدود ۳ ماه «stable» می‌ماند. برای سروری که دستتان هم به آن نمی‌رسد، انتخاب درستی نیست.",
      },
      {
        key: "stable",
        name: "stable",
        version: "7.3.8 (آخرین)",
        who: "گری کرو-هارتمن و ساشا لوین (تیم stable)",
        cadence: "شاخه‌های فقط-رفع‌اشکال که از هر انتشار mainline جدا می‌شوند. تقریباً هر هفته انتشار: 7.3.1، 7.3.2 و…",
        moreTitle: "بیشتر دارد",
        more: [
          "رفع‌اشکال‌های امن و بازبینی‌شده که از mainline برگشت زده می‌شوند",
          "اصلاحات امنیتی (CVE) — بیشتر به‌روزرسانی‌های توزیع‌ها از همین‌جا می‌آید",
          "شناسه‌های سخت‌افزاری جدید و quirksها که به درایورهای موجود اضافه می‌شود",
        ],
        lessTitle: "هزینه",
        less: "صفر امکان جدید، همیشه. قوانین سخت‌گیرانه است: فیکس باید قبلاً در mainline باشد، کوچک باشد (زیر ۱۰۰ خط) و واضحاً درست باشد.",
      },
      {
        key: "lts",
        name: "longterm / LTS",
        version: "6.18 · 6.12 · 6.6 · 6.1",
        who: "گری کرو-هارتمن و ساشا لوین",
        cadence: "هر سال یکی از سری‌های stable برای نگهداری بلندمدت انتخاب می‌شود: استاندارد ۲ سال، و با پروژهٔ CIP تا ۶ تا ۱۰ سال تمدید می‌شود (۶.۱۲ مسیر ۱۰ ساله دارد).",
        moreTitle: "بیشتر دارد",
        more: [
          "سال‌ها فیکس برگشت‌خورده: 6.18 و 6.12 تا دسامبر ۲۰۲۸، 6.6 و 6.1 تا دسامبر ۲۰۲۷",
          "یک ABI منجمدِ درایور/هسته داخل شاخه — ماژول‌های خارج از درخت همچنان کامپایل می‌شوند",
          "مبنای گواهی‌های سازمانی (SLES و RHEL و Ubuntu LTS روی همین‌ها ساخته می‌شوند)",
        ],
        lessTitle: "هزینه",
        less: "سخت‌افزارهایی که بعد از برش شاخه عرضه شده‌اند، بدون زحمت اضافه پشتیبانی نمی‌شوند.",
      },
      {
        key: "next",
        name: "linux-next",
        version: "درخت یکپارچه‌سازی",
        who: "استفان راثول",
        cadence: "هر روز از درختِ همهٔ نگهدارنده‌های زیرسیستم بازسازی می‌شود. اجرای آزمایشیِ پنجرهٔ ادغام بعدی است.",
        moreTitle: "بیشتر دارد",
        more: [
          "آینده: هرچیزی که (احتمالاً) به mainline بعدی می‌رسد",
          "هشدار زودهنگام شکستن‌ها، قبل از رسیدن به یک انتشار",
        ],
        lessTitle: "هزینه",
        less: "هر روز ممکن است بشکند. برای توسعه‌دهندگان کرنل و CI، نه برای ماشین‌های روزمره.",
      },
    ],
    table: {
      head: ["کانال", "امکانات جدید", "فیکس باگ/CVE", "عمر پشتیبانی", "ریسک", "مناسب برای"],
      rows: [
        ["mainline (7.4)", "همه", "به‌زودی stable می‌شود", "~۳ ماه بعد از انتشار", "متوسط", "سخت‌افزار جدید، علاقه‌مندان، توسعه‌دهندگان کرنل"],
        ["stable (7.3.y)", "هیچ", "پیوسته", "~۳ ماه", "کم", "دسکتاپ‌هایی که کرنل تازه + فیکس می‌خواهند"],
        ["longterm 6.18 / 6.12", "منجمد", "سال‌ها backport", "۲ تا ۱۰ سال", "کم‌ترین", "سرور، امبدد، محیط عملیاتی"],
        ["Arch linux-lts (6.18.y)", "LTS منجمد", "مثل longterm", "دسامبر ۲۰۲۸", "کم‌ترین", "سیستم‌های آرچ که نباید غافلگیرتان کنند"],
        ["PREEMPT_RT (داخل کرنل از ۶.۱۲)", "مثل پایه", "مثل پایه", "تابع شاخهٔ پایه", "کم", "تولید موسیقی، رباتیک، کنترل صنعتی"],
        ["linux-zen / XanMod / Liquorix", "تنظیم دسکتاپ", "تابع stableهای جدید", "غلتان (rolling)", "کم تا متوسط", "دسکتاپ روان، گیمینگ، تأخیر ورودی کم"],
        ["linux-hardened", "پیکربندی سختگیرانه", "تابع stableهای جدید", "غلتان (rolling)", "کم", "سیستم‌های امنیت‌محور"],
        ["linux-next", "هر چه در راه است", "هیچ", "هیچ", "بیش‌ترین", "آزمودن آینده، CI"],
      ],
    },
    distros: [
      {
        key: "archlinux",
        name: "Arch linux",
        tag: "بسته",
        desc: "بستهٔ اصلی کرنل آرچ، تقریباً بلافاصله آخرین انتشار mainline را دنبال می‌کند.",
        more: "بیشتر دارد: تازه‌ترین امکانات، تازه‌ترین پشتیبانی سخت‌افزار، انتشار فقط چند روز بعد از upstream.",
      },
      {
        key: "archlts",
        name: "Arch linux-lts",
        tag: "بسته",
        desc: "بستهٔ LTS آرچ. یکی از شاخه‌های longterm را دنبال می‌کند — امروز 6.18.67 (اواخر ۲۰۲۶ از 6.12 جلو زد).",
        more: "بیشتر دارد: شاخه‌ای که تا دسامبر ۲۰۲۸ پشتیبانی می‌شود، غافلگیری کمتر در به‌روزرسانی‌ها؛ در عوض درایورهای سخت‌افزارهای کاملاً جدید را ندارد.",
      },
      {
        key: "rt",
        name: "PREEMPT_RT (زمان‌واقعی)",
        tag: "پیکربندی",
        desc: "از کرنل ۶.۱۲، پیش‌دستی زمان‌واقعی در خود mainline ادغام شده: فقط CONFIG_PREEMPT_RT را روشن کنید. قبل از ۶.۱۲ به‌صورت وصلهٔ خارج از درخت زندگی می‌کرد.",
        more: "بیشتر دارد: سقف مشخص برای تأخیر زمان‌بندی (بیدارشدن قطعی)، رشته‌ای‌شدن هندلرهای وقفه. امکان جدیدی اضافه نمی‌کند — توان متوسط را با بدترین‌حالت تأخیر معامله می‌کند.",
      },
      {
        key: "zen",
        name: "linux-zen",
        tag: "دسکتاپ",
        desc: "کرنل دسکتاپ‌تنظیم‌شدهٔ آرچ: زمان‌بند ورودی/خروجی BFQ به‌صورت پیش‌فرض، TCP با BBRv3، بیلد با دستورات پیشرفتهٔ x86_64 و بخش‌هایی از وصله‌های Clear Linux.",
        more: "بیشتر دارد: روانی تعاملی و تأخیر ورودی کمتر زیر بار؛ تنظیماتی که upstream برای همه جا معتبر نمی‌داند.",
      },
      {
        key: "xanmod",
        name: "XanMod",
        tag: "دسکتاپ",
        desc: "کرنل‌های آماده با تنظیمات سفارشی، جداگانه برای هر نسل ریزمعماری کامپایل می‌شوند (x86-64-v2 / v3 / v4) و واریانت RT و LTS هم دارند.",
        more: "بیشتر دارد: بهینه‌سازی کامپایلری برای نسل پردازندهٔ شما، تنظیم اضافه برای دسکتاپ و گیمینگ، بسته‌های آمادهٔ راحت.",
      },
      {
        key: "liquorix",
        name: "Liquorix",
        tag: "دسکتاپ",
        desc: "همان وصله‌های zen با پیکربندی دبیانی و پیکربندی دسکتاپ تعاملی.",
        more: "بیشتر دارد: پیش‌فرض‌های تهاجمی‌ترِ پاسخ‌دهی برای کاربران دبیان/اوبونتو.",
      },
      {
        key: "hardened",
        name: "linux-hardened",
        tag: "امنیت",
        desc: "بستهٔ آرچ بر اساس توصیه‌های پروژهٔ خودمحافظتی کرنل (KSPP) ساخته می‌شود.",
        more: "بیشتر دارد: sysctlهای قفل‌شده، محافظت‌های حافظه‌ای سخت‌گیرانه‌تر، سطح حملهٔ کوچک‌تر — با هزینهٔ عملکردی اندک.",
      },
      {
        key: "ubuntu",
        name: "اوبونتو: GA در برابر HWE",
        tag: "بسته",
        desc: "انتشارهای LTS اوبونتو یک کرنل GA (در دسترس عموم) با نسخهٔ اصلی منجمد ارائه می‌کنند و یک کرنل HWE (فعال‌سازی سخت‌افزار) که سری‌های جدیدتر را روی انتشار قدیمی می‌آورد.",
        more: "HWE بیشتر دارد: پشتیبانی سخت‌افزارهایی که بعد از انتشار آمده‌اند؛ GA بیشتر دارد: پیش‌بینی‌پذیری مطلق.",
      },
    ],
    pick: [
      { if: "ورک‌استیشن / گیمینگ / لپ‌تاپ جدید", then: "جدیدترین stable (یا zen/XanMod اگر تنظیم اضافهٔ دسکتاپ می‌خواهید)." },
      { if: "سرور، NAS، محیط عملیاتی", then: "جدیدترین longterm (6.18.y) یا بستهٔ LTS توزیع." },
      { if: "تولید موسیقی، CNC، رباتیک", then: "کرنلی با CONFIG_PREEMPT_RT (از ۶.۱۲ داخل خود کرنل است)." },
      { if: "یادگیری ساختار درونی کرنل", then: "این سایت را روی ۶.۶ بخوانید، برای آزمایش mainline بسازید — مبانی تقریباً تغییر نمی‌کنند." },
    ],
    links: [
      { label: "نقشهٔ انتشارهای kernel.org", href: "https://www.kernel.org/category/releases.html" },
      { label: "endoflife.date/linux", href: "https://endoflife.date/linux" },
      { label: "ArchWiki: Kernel", href: "https://wiki.archlinux.org/title/Kernel" },
      { label: "XanMod", href: "https://xanmod.org" },
      { label: "Liquorix", href: "https://liquorix.net" },
    ],
  },
  about: {
    metaTitle: "درباره",
    heading: "دربارهٔ kernel.walk",
    intro:
      "این سایت یک روایت گزیده و خط‌به‌خط از کرنل لینوکس است. الان {subsystems} زیرسیستم، {functions} تابع و {lines} خط سورس را با {annotated} تفسیرِ هم‌خط پوشش می‌دهد. آینه‌ای از تمام ۳۰ میلیون خط کرنل نیست — مسیری ساختارمند در کدی است که هر ثانیه روی هر ماشینی اجرا می‌شود.",
    cards: [
      {
        icon: "shield",
        t: "دقت مو‌به‌مو",
        d: "هر خط کد از درخت دقیق v6.6 در torvalds/linux کپی شده است. جایی که تابع‌ها طولانی‌اند، گزیدنِ کوتاه‌شده روایت را خوانا نگه می‌دارد و حذف با یک خط محوشدهٔ … نشان داده می‌شود — هیچ‌وقت بی‌صدا.",
      },
      {
        icon: "layers",
        t: "دو نسخهٔ کامل: انگلیسی و فارسی",
        d: "همهٔ متن‌ها دو بار وجود دارند — در src/data/kernel/ (انگلیسی) و src/data/kernel-fa/ (فارسی). خطوط کد یکی‌اند و بایت‌به‌بایت مشترک‌اند؛ دکمهٔ هدر هر رشتهٔ رابط کاربری، جهت صفحه (چپ‌به‌راست/راست‌به‌چپ) و زبان تفسیرها را عوض می‌کند. نسخهٔ فارسی، شناسه‌های کرنل را مثل ادبیات فنی فارسی، به لاتین نگه می‌دارد.",
      },
      {
        icon: "fork",
        t: "چطور گسترشش دهیم؟",
        d: "یک فایل جدید که یک شیء Subsystem را صادر می‌کند بسازید، به src/data/kernel/index.ts (و kernel-fa) اضافه‌اش کنید و در صورت نیاز آیکونش را ثبت کنید. هر خط { code, note } است — note درست زیر همان خطی که توضیح می‌دهد رندر می‌شود.",
      },
      {
        icon: "lang",
        t: "آماده برای نسخهٔ راست",
        d: "رابط کاربری، لایه‌ای نازک روی فایل‌های دادهٔ تایپ‌دار است و هایلایتر سینتکس (src/lib/highlight.ts) هیچ وابستگی‌ای ندارد. این عمدی است: همان داده‌ها می‌توانند فرانت Leptos/Yew/WASM یا بک‌اند Rust را تغذیه کنند — مدل محتوا از بازنویسی جان سالم به در می‌برد.",
      },
    ],
    rtlHeading: "سوییچ دوزبانه چطور کار می‌کند؟",
    rtlSteps: [
      { t: "یک Provider", d: "LanguageProvider سمت کلاینت، انتخاب شما را در localStorage ذخیره می‌کند و سپس <html lang> و <html dir> را ست می‌کند. فارسی، کل چیدمان را همان لحظه به راست‌به‌چپ برمی‌گرداند — بدون رفرش صفحه." },
      { t: "CSS منطقی همه‌جا", d: "چیدمان هرگز از utilityهای چپ/راست استفاده نمی‌کند — فقط ms-، me-، ps-، pe-، start- و end-. پس راست‌به‌چپ فقط یک تغییر پراپرتی است، نه بازنویسی استایل‌شیت." },
      { t: "کد چپ‌به‌راست می‌ماند", d: "خطوط کد و شماره‌ها حتی در نسخهٔ فارسی به LTR قفل‌اند تا تورفتگی و هایلایت درست بماند؛ فقط متن‌ها (تفسیرها) از جهت صفحه پیروی می‌کنند." },
      { t: "فونت‌ها", d: "انگلیسی از Geist استفاده می‌کند؛ فارسی برای متن رابط به Vazirmatn می‌رود و کد روی مونواسپیس می‌ماند. هر دو با next/font بارگذاری می‌شوند، بدون پرش چیدمان." },
    ],
    tip:
      "نکته: برای افزودن زبان سوم، src/data/kernel/ را به src/data/kernel-xx/ کپی کنید، فقط فیلدهای متنی را ترجمه کنید، یک مدخل دیکشنری UI بسازید و اتحاد Lang را گسترش دهید — کد رابط کاربری تغییر نمی‌کند.",
    ready: "آمادهٔ کاوش هستید؟",
    readyLink: "از توالی بوت شروع کنید",
  },
  footer: {
    tagline: "خوانش خط‌به‌خط کرنل لینوکس ۶.۶: سورس عیناً نقل‌شده، تفسیر در همان خط، مرتب‌شده بر اساس زیرسیستم — به انگلیسی و فارسی.",
    subHeading: "زیرسیستم‌ها",
    refHeading: "منابع",
    versionsLink: "شرح نسخه‌های کرنل",
    glossaryLink: "واژه‌نامهٔ اصطلاحات کرنل",
    aboutLink: "درباره و روش‌شناسی",
    credit: "ساخته‌شده توسط مهدی ولایتی",
    copyright:
      "گزیده‌های سورس © لینوس توروالدز و مشارکت‌کنندگان است، GPLv2 — برای آموزش نقل شده. تفسیرها و طراحی سایت آزادانه قابل استفاده‌اند.",
  },
};

export type UI = typeof en;
export const dictionaries: Record<Lang, UI> = { en, fa };
