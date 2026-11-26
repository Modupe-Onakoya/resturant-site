import type { ReactNode } from "react";

// Small uppercase label with a line before it, used above headings
export default function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[2.5px] ${light ? "text-[#E8A91D]" : "text-[#65582f]"}`}>
      <span className="h-px w-8 bg-[#bf8b1e]" />
      {children}
    </p>
  );
}
