import { boot } from "./boot";
import { process } from "./process";
import { sched } from "./sched";
import { mm } from "./mm";
import { syscallEntry } from "./syscall";
import { interrupts } from "./irq";
import { vfs } from "./vfs";
import { locking } from "./locking";
import { glossary } from "./glossary";
import type { Subsystem } from "../kernel/types";

/**
 * Persian edition of the kernel data. IDs, function names, file paths and
 * every `code` line are identical to the English dataset; only the prose
 * (tagline, overview, summary, notes, takeaways, glossary defs) is Persian.
 */
export const subsystemsFa: Subsystem[] = [
  boot,
  process,
  sched,
  mm,
  syscallEntry,
  interrupts,
  vfs,
  locking,
];

export { glossary as glossaryFa };
