// Minimal, dependency-free C tokenizer for kernel source display.
// Returns token spans per line; block comments are tracked across lines.

export type TokKind =
  | "plain"
  | "kw"      // keywords / control flow
  | "ty"      // types
  | "attr"    // kernel attributes (__init, __sched, asmlinkage...)
  | "mac"     // ALL_CAPS macros/constants
  | "fn"      // function call
  | "str"     // strings / chars
  | "num"     // numbers
  | "com"     // comments
  | "pre";    // preprocessor

export interface Tok {
  kind: TokKind;
  v: string;
}

const KEYWORDS = new Set([
  "if","else","for","while","do","switch","case","default","break","continue",
  "return","goto","sizeof","static","extern","const","volatile","register",
  "struct","union","enum","inline","restrict","asm","goto","fallthrough",
]);

const TYPES = new Set([
  "void","char","short","int","long","float","double","signed","unsigned","bool",
  "size_t","ssize_t","u8","u16","u32","u64","s8","s16","s32","s64","__u8","__u16",
  "__u32","__u64","__s8","__s16","__s32","__s64","pid_t","uid_t","gfp_t","loff_t",
  "pte_t","pmd_t","pud_t","pgd_t","vm_fault_t","irqreturn_t","gfp","atomic_t",
  "spinlock_t","raw_spinlock_t","nodemask_t","vm_area_struct","task_struct","file",
  "inode","page","folio","list_head","hlist_node","completion","kmem_cache",
  "irq_desc","irqaction","softirq_action","sched_entity","cfs_rq","sched_class",
  "rq","rq_flags","mutex","mutex_waiter","pid","cred","mm_struct","fs_struct",
  "files_struct","signal_struct","sighand_struct","nsproxy","kernel_clone_args",
  "pt_regs","sched_statistics","zone","zonelist","zoneref","alloc_context",
]);

const ATTRS = new Set([
  "__init","__initdata","__exit","__ref","__sched","__visible","asmlinkage",
  "noinline","notrace","__always_inline","__latent_entropy","__no_sanitize_address",
  "likely","unlikely","WARN_ON","WARN","WARN_ONCE","WARN_ON_ONCE","BUG","BUG_ON",
  "BUG_ON_GFP","WARN_ON_ONCE_GFP","might_sleep","lockdep_assert_irqs_enabled",
  "__acquire","__release","RCU_LOCKDEP_WARN","rcu_is_watching","data_race",
  "READ_ONCE","WRITE_ONCE","IS_ERR","IS_ERR_OR_NULL","PTR_ERR","ERR_PTR",
  "__set_current_state","set_current_state","current","EXPORT_SYMBOL",
  "__visible_notrace","SYSCALL_DEFINE3","for_each_class","for_each_action_of_desc",
]);

export function isAllCaps(name: string): boolean {
  return /^[A-Z][A-Z0-9_]*$/.test(name) && name.length > 1;
}

const WORD = /[A-Za-z_][A-Za-z0-9_]*/y;
const NUM = /0[xX][0-9a-fA-F']+|\d[\d'.]*[uUlLfF]*/y;
const WS = /\s+/y;

export function highlightLines(lines: string[]): Tok[][] {
  const out: Tok[][] = [];
  let inBlockComment = false;

  for (const line of lines) {
    const toks: Tok[] = [];
    let i = 0;

    const push = (kind: TokKind, v: string) => {
      if (!v) return;
      const last = toks[toks.length - 1];
      if (last && last.kind === kind) last.v += v;
      else toks.push({ kind, v });
    };

    if (inBlockComment) {
      const end = line.indexOf("*/");
      if (end === -1) {
        push("com", line);
        out.push(toks);
        continue;
      }
      push("com", line.slice(0, end + 2));
      i = end + 2;
      inBlockComment = false;
    }

    while (i < line.length) {
      const rest = line.slice(i);
      const ch = line[i];

      // block comment
      if (ch === "/" && rest.startsWith("/*")) {
        const end = line.indexOf("*/", i + 2);
        if (end === -1) {
          push("com", line.slice(i));
          inBlockComment = true;
          i = line.length;
        } else {
          push("com", line.slice(i, end + 2));
          i = end + 2;
        }
        continue;
      }
      // line comment
      if (ch === "/" && rest.startsWith("//")) {
        push("com", line.slice(i));
        break;
      }
      // strings
      if (ch === '"' || ch === "'") {
        let j = i + 1;
        while (j < line.length) {
          if (line[j] === "\\") { j += 2; continue; }
          if (line[j] === ch) { j++; break; }
          j++;
        }
        push("str", line.slice(i, j));
        i = j;
        continue;
      }
      // preprocessor
      if (ch === "#" && /^\s*#/.test(line)) {
        push("pre", line.slice(i));
        break;
      }
      // whitespace
      WS.lastIndex = 0;
      const ws = WS.exec(line.slice(i));
      if (ws && ws.index === 0) {
        push("plain", ws[0]);
        i += ws[0].length;
        continue;
      }
      // numbers
      NUM.lastIndex = 0;
      const num = NUM.exec(line.slice(i));
      if (num && num.index === 0 && /\d/.test(ch)) {
        push("num", num[0]);
        i += num[0].length;
        continue;
      }
      // words
      WORD.lastIndex = 0;
      const word = WORD.exec(line.slice(i));
      if (word && word.index === 0) {
        const w = word[0];
        const after = line.slice(i + w.length);
        let kind: TokKind;
        if (KEYWORDS.has(w)) kind = "kw";
        else if (ATTRS.has(w)) kind = "attr";
        else if (TYPES.has(w)) kind = "ty";
        else if (isAllCaps(w)) kind = "mac";
        else if (/^\s*\(/.test(after)) kind = "fn";
        else kind = "plain";
        push(kind, w);
        i += w.length;
        continue;
      }
      // punctuation / operators
      push("plain", ch);
      i++;
    }

    out.push(toks);
  }
  return out;
}

export const TOKEN_CLASS: Record<TokKind, string> = {
  plain: "text-zinc-300",
  kw: "text-purple-400",
  ty: "text-cyan-400",
  attr: "text-rose-400",
  mac: "text-amber-400",
  fn: "text-sky-400",
  str: "text-emerald-400/90",
  num: "text-orange-400",
  com: "text-zinc-500 italic",
  pre: "text-yellow-500",
};
