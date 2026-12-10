export interface GlossaryEntry {
  term: string;
  def: string;
  tag: string;
}

export const glossary: GlossaryEntry[] = [
  { term: "task_struct", def: "The kernel's descriptor for one schedulable task (process or thread). ~7 KB, allocated from its own slab cache; everything the kernel knows about a task lives here.", tag: "process" },
  { term: "process vs thread", def: "No fundamental difference inside the kernel: both are task_struct. A thread simply shares mm, files and signal handlers (CLONE_VM|CLONE_FILES|CLONE_SIGHAND) with its group.", tag: "process" },
  { term: "PID namespaces", def: "struct pid separates the numeric id from the task, letting one task have different numbers in different namespaces — the foundation of container PID trees.", tag: "process" },
  { term: "struct rq", def: "Per-CPU runqueue owned by the scheduler: current task, clock, per-class queues, lock. Protected by its own raw spinlock taken in __schedule().", tag: "sched" },
  { term: "vruntime", def: "Wall-clock runtime divided by the task's weight (nice level). The fair class schedules the entity with the smallest vruntime — the whole CFS/EEVDF fairness model in one number.", tag: "sched" },
  { term: "EEVDF", def: "Earliest Eligible Virtual Deadline First — the fair-class algorithm since 6.6. Adds per-entity time slices and virtual deadlines on top of CFS's vruntime ordering.", tag: "sched" },
  { term: "TIF_NEED_RESCHED", def: "Per-task flag set when a higher-priority task becomes runnable; checked at syscall return and interrupt return to trigger __schedule().", tag: "sched" },
  { term: "GFP flags", def: "Get-Free-Page flags (GFP_KERNEL, GFP_ATOMIC, GFP_NOFS...) encoding whether the allocator may sleep, reclaim, or touch filesystems.", tag: "mm" },
  { term: "buddy allocator", def: "Physical page allocator organizing free memory into power-of-two block orders (4 KiB .. 4 MiB). Splitting and coalescing keep external fragmentation manageable.", tag: "mm" },
  { term: "SLUB", def: "The slab allocator implementation used by default: per-object caches (task_struct, inode...) with per-CPU freelists for near-lock-free allocation.", tag: "mm" },
  { term: "page fault", def: "CPU exception raised when an address is not mapped or lacks permission. The kernel resolves it via handle_mm_fault -> handle_pte_fault: demand paging, swap-in or CoW.", tag: "mm" },
  { term: "copy-on-write", def: "After fork(), parent and child share pages marked read-only. The first write raises a fault and the kernel copies the page privately — fork becomes cheap.", tag: "mm" },
  { term: "page cache", def: "RAM cache of file contents, keyed by (inode, index). read()/write() and mmap() all run through it; writeback flushes dirty pages to disk.", tag: "mm" },
  { term: "VMA", def: "vm_area_struct: one contiguous mapped region of a process address space (its permissions, backing file, flags). mmap() creates one; page faults resolve against it.", tag: "mm" },
  { term: "struct file", def: "Open file description referenced by fds: mode flags, method table (f_op), position. Two fds can point at one struct file (dup); the VFS calls f_op->read on it.", tag: "vfs" },
  { term: "dentry / inode", def: "dentry = directory-entry cache of path components; inode = on-disk/derived metadata of one file. Path lookup walks dentries to reach the inode.", tag: "vfs" },
  { term: "f_op", def: "file_operations vtable — read_iter, write_iter, mmap, fsync... The mechanism that lets one read() syscall drive ext4, NFS, a pipe or /proc identically.", tag: "vfs" },
  { term: "syscall dispatch", def: "On x86-64: 'syscall' instruction -> entry asm saves pt_regs -> do_syscall_64 -> sys_call_table[nr](regs). Return value goes back in regs->ax.", tag: "syscall" },
  { term: "seccomp", def: "Syscall filter attached to a task (BPF program); evaluated in syscall_enter_from_user_mode before dispatch. Docker/browsers use it to restrict attack surface.", tag: "syscall" },
  { term: "irq_desc", def: "Generic IRQ descriptor per interrupt line: state flags, action list, chip callbacks (mask/ack/eoi), affinity mask, per-CPU stats.", tag: "irq" },
  { term: "threaded IRQ", def: "request_threaded_irq splits handling: a minimal hardirq handler returns IRQ_WAKE_THREAD and the real work runs in a schedulable kernel thread.", tag: "irq" },
  { term: "softirq", def: "Static set of deferred-work contexts (NET_RX, BLOCK, TIMER...) executed in __do_softirq() on IRQ exit or by ksoftirqd, with a 2 ms budget per invocation.", tag: "irq" },
  { term: "spinlock", def: "Busy-wait lock for short critical sections usable in interrupt context. raw_spinlock_irqsave disables interrupts locally so the lock holder cannot be preempted by the same IRQ.", tag: "locking" },
  { term: "mutex", def: "Sleeping lock with FIFO waiters, optimistic spinning and handoff fairness. Only usable where sleeping (schedule()) is legal.", tag: "locking" },
  { term: "RCU", def: "Read-Copy-Update: readers run lock-free under rcu_read_lock(); writers copy, publish atomically, and free old data after a grace period (synchronize_rcu).", tag: "locking" },
  { term: "grace period", def: "RCU interval that ends once every CPU has passed a quiescent state — the proof that no pre-existing reader can still reference the old object.", tag: "locking" },
  { term: "preempt_count", def: "Per-task counter (per-CPU on some archs) tracking hardirq/softirq/preempt nesting; drives in_interrupt()/in_atomic() checks and preemption decisions.", tag: "locking" },
  { term: "initcall", def: "Linker-collected function tables (early..late levels) executed at boot in kernel_init_freeable(). module_init() registers into one of these for built-in code.", tag: "boot" },
];
