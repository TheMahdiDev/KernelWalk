import type { Subsystem } from "./types";

export const syscallEntry: Subsystem = {
  id: "syscalls",
  name: "System Call Entry",
  tagline: "How userspace knocks on the kernel's door (x86-64)",
  icon: "DoorOpen",
  version: "Linux 6.6",
  paths: ["arch/x86/entry/common.c"],
  overview: [
    "When your program calls read(), glibc puts the syscall number in RAX, arguments in RDI/RSI/RDX..., and executes the 'syscall' instruction. The CPU swaps to the kernel stack, jumps to the entry point in assembly (entry_SYSCALL_64 in arch/x86/entry/entry_64.S), saves registers into struct pt_regs, and calls do_syscall_64() — the first C function every syscall lands in.",
    "Two lines of defense matter here: syscall_enter_from_user_mode() handles entry accounting (ptrace/seccomp run via tracepoints) and do_syscall_x64() indexes the dispatch table with a Spectre-v1-safe clamp.",
  ],
  structures: [
    { term: "struct pt_regs", def: "The register snapshot saved on the kernel stack at every entry: RAX holds the syscall number on the way in and the return value on the way out." },
    { term: "sys_call_table", def: "Array of function pointers indexed by syscall number; element i is the handler for syscall i (read = 0, write = 1...)." },
    { term: "seccomp", def: "Syscall filtering framework; filters run during syscall_enter_from_user_mode() and can kill the task." },
  ],
  functions: [
    {
      id: "do-syscall-64",
      name: "do_syscall_64",
      file: "arch/x86/entry/common.c",
      summary:
        "The C landing point of every 64-bit syscall (verbatim v6.6). Entry accounting, table dispatch with x32 fallback, and the structured exit path that handles signals, rescheduling and tracepoints.",
      concepts: [
        { term: "noinstr", def: "Marks code where instrumentation (KCOV/KCSAN/tracing) must not run — entry code has fragile context." },
        { term: "syscall number", def: "Arrives in regs->ax from the 'syscall' instruction; -1 means the caller ran an invalid syscall instruction sequence." },
        { term: "x32 ABI", def: "Compat layer where 64-bit syscalls get numbers above 0x40000000 with 32-bit pointer types (do_syscall_x32)." },
      ],
      lines: [
        { code: "__visible noinstr void do_syscall_64(struct pt_regs *regs, int nr)", note: "Called from the assembly entry with the saved register file and the syscall number extracted from RAX. noinstr keeps fragile entry code uninstrumented." },
        { code: "{" },
        { code: "	add_random_kstack_offset();", note: "Randomize the kernel stack layout per syscall (hardening against stack-based attacks)." },
        { code: "	nr = syscall_enter_from_user_mode(regs, nr);", note: "Generic entry bookkeeping: RCU watch, seccomp filters, ptrace syscall-entry stops, audit. The (possibly rewritten) syscall number comes back — seccomp may change or reject it." },
        { code: "" },
        { code: "	instrumentation_begin();", note: "From here normal instrumentation is allowed — we have done the minimal fragile work." },
        { code: "" },
        { code: "	if (!do_syscall_x64(regs, nr) && !do_syscall_x32(regs, nr) && nr != -1) {", note: "Try the native 64-bit table, then the x32 table; nr == -1 is the sentinel for a bogus syscall instruction and must be treated as a silent no-op." },
        { code: "		/* Invalid system call, but still a system call. */", note: "Verbatim comment: unknown numbers do not fault — they fail politely." },
        { code: "		regs->ax = __x64_sys_ni_syscall(regs);", note: "ni_syscall = 'not implemented': returns -ENOSYS to the caller. This is why probing syscall numbers is safe." },
        { code: "	}" },
        { code: "" },
        { code: "	instrumentation_end();" },
        { code: "	syscall_exit_to_user_mode(regs);", note: "Structured exit: may run signal handlers, reschedule if TIF_NEED_RESCHED, process task_work, then iret/sysret back to userspace. The syscall 'returns' inside this call." },
        { code: "}" },
      ],
      takeaways: [
        "Every syscall — read, mmap, futex — spends exactly one frame in this function.",
        "seccomp rewrites happen before dispatch: the nr you see below may differ from what userspace sent.",
        "regs->ax is simultaneously the input (syscall nr) and the output (return value) register.",
      ],
    },
    {
      id: "do-syscall-x64",
      name: "do_syscall_x64",
      file: "arch/x86/entry/common.c",
      summary:
        "The native dispatch table lookup, verbatim v6.6 — three lines that decide which handler runs.",
      concepts: [
        { term: "array_index_nospec", def: "Bounds-checked index with the Spectre-v1 (bounds-check-bypass) mitigation applied — the CPU speculates safely." },
        { term: "unr", def: "'Unsigned nr': casting the signed int to unsigned turns negative numbers into huge values that fail the bounds check in one comparison." },
      ],
      lines: [
        { code: "static __always_inline bool do_syscall_x64(struct pt_regs *regs, int nr)", note: "__always_inline: inlined into do_syscall_64 — a syscall dispatch must not pay call overhead." },
        { code: "{" },
        { code: "	/*" },
        { code: "	 * Convert negative numbers to very high and thus out of range" },
        { code: "	 * numbers for comparisons." },
        { code: "	 */", note: "Verbatim comment: the one-comparison negative-number trick." },
        { code: "	unsigned int unr = nr;", note: "(unsigned)-1 == 4294967295, far above NR_syscalls — negatives are rejected without a second comparison." },
        { code: "" },
        { code: "	if (likely(unr < NR_syscalls)) {", note: "Bounds check against the table size (about 450 on current x86-64)." },
        { code: "		unr = array_index_nospec(unr, NR_syscalls);", note: "Spectre-v1 mitigation: even under speculation the index is clamped, so out-of-range speculative loads cannot leak table neighbors through the cache." },
        { code: "		regs->ax = sys_call_table[unr](regs);", note: "THE dispatch: call the handler with the saved registers; the handler writes its return value directly into regs->ax, which the exit path delivers to userspace." },
        { code: "		return true;" },
        { code: "	}" },
        { code: "	return false;" },
        { code: "}" },
      ],
      takeaways: [
        "The whole syscall dispatch is a bounds check plus one indexed call — deliberately cache-friendly and branch-predictable.",
        "Syscall numbers > table size return -ENOSYS instead of faulting, which lets libc probe for syscall availability.",
        "Every handler has the same shape (long fn(struct pt_regs *regs)) — that uniformity is what makes the table possible.",
      ],
    },
  ],
};
