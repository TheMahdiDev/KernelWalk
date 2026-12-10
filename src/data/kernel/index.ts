import { boot } from "./boot";
import { process } from "./process";
import { sched } from "./sched";
import { mm } from "./mm";
import { syscallEntry } from "./syscall";
import { interrupts } from "./irq";
import { vfs } from "./vfs";
import { locking } from "./locking";
import { glossary } from "./glossary";
import type { Subsystem, KernelFunction, KernelLine } from "./types";

export const subsystems: Subsystem[] = [
  boot,
  process,
  sched,
  mm,
  syscallEntry,
  interrupts,
  vfs,
  locking,
];

export { glossary };
export * from "./types";

export function getSubsystem(id: string): Subsystem | undefined {
  return subsystems.find((s) => s.id === id);
}

export function allFunctions(): { subsystem: Subsystem; fn: KernelFunction }[] {
  const out: { subsystem: Subsystem; fn: KernelFunction }[] = [];
  for (const s of subsystems) for (const fn of s.functions) out.push({ subsystem: s, fn });
  return out;
}

export function siteStats(list: Subsystem[] = subsystems) {
  let annotated = 0;
  let totalLines = 0;
  let functions = 0;
  for (const s of list) {
    functions += s.functions.length;
    for (const fn of s.functions) {
      for (const line of fn.lines as KernelLine[]) {
        totalLines++;
        if (line.note) annotated++;
      }
    }
  }
  return { subsystems: subsystems.length, functions, annotated, totalLines };
}
