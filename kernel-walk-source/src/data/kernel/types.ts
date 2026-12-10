// Data model for annotated kernel code.

export interface KernelLine {
  /** The raw source line, exactly as it appears in the kernel tree. */
  code: string;
  /** Line-by-line explanation shown directly beneath the code line. */
  note?: string;
  /** Render dimmed (used for omission markers such as `/* ... *\/`). */
  dim?: boolean;
}

export interface Concept {
  term: string;
  def: string;
}

export interface KernelFunction {
  id: string;
  name: string;
  file: string;
  summary: string;
  extra?: string;
  concepts?: Concept[];
  lines: KernelLine[];
  takeaways?: string[];
}

export interface Subsystem {
  id: string;
  name: string;
  tagline: string;
  icon: string;
  version: "Linux 6.6";
  overview: string[];
  paths: string[];
  structures?: Concept[];
  functions: KernelFunction[];
}

export type { Concept as KeyStructure };
