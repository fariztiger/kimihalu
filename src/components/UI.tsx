import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, X } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { useEffect } from "react";
import { cn } from "../utils/cn";
import type { Feasibility } from "../types";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45", className)}>
      <span className="h-1 w-1 rounded-full bg-acid" />
      {children}
    </div>
  );
}

export function Button({ className, children, variant = "primary", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" | "outline" | "danger" }) {
  return (
    <button
      className={cn(
        "group inline-flex min-h-10 items-center justify-center gap-2 rounded-full px-4 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.12em] transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-40",
        variant === "primary" && "bg-acid text-[#10120d] hover:bg-[#e5ff92] hover:shadow-[0_0_30px_rgba(217,255,99,.16)]",
        variant === "ghost" && "bg-white/[0.055] text-white/75 hover:bg-white/[0.1] hover:text-white",
        variant === "outline" && "border border-white/15 bg-transparent text-white/70 hover:border-white/35 hover:text-white",
        variant === "danger" && "border border-coral/30 bg-coral/10 text-[#ffad90] hover:bg-coral/20",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("panel rounded-2xl", className)}>{children}</div>;
}

export function Meter({ value, color = "#d9ff63", className }: { value: number; color?: string; className?: string }) {
  return (
    <div className={cn("h-1 overflow-hidden rounded-full bg-white/[0.08]", className)}>
      <motion.div
        className="h-full rounded-full"
        style={{ backgroundColor: color }}
        initial={{ width: 0 }}
        animate={{ width: `${Math.max(0, Math.min(100, value))}%` }}
        transition={{ duration: .65, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  );
}

export function Tag({ label, compact = false }: { label: Feasibility; compact?: boolean }) {
  const green = label.startsWith("🟢");
  const yellow = label.startsWith("🟡");
  return (
    <span className={cn(
      "inline-flex w-fit items-center rounded-full border font-mono uppercase tracking-[0.08em]",
      compact ? "px-2 py-1 text-[8px]" : "px-2.5 py-1.5 text-[9px]",
      green && "border-acid/20 bg-acid/[0.07] text-[#dfff91]",
      yellow && "border-amber-300/20 bg-amber-300/[0.07] text-amber-200/90",
      !green && !yellow && "border-rose-400/20 bg-rose-400/[0.07] text-rose-200/90",
    )}>
      {label}
    </span>
  );
}

export function Modal({ open, onClose, title, kicker, children, wide = false }: { open: boolean; onClose: () => void; title: string; kicker?: string; children: ReactNode; wide?: boolean }) {
  useEffect(() => {
    if (!open) return;
    const handler = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", handler);
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = old;
    };
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.button aria-label="Close dialog" onClick={onClose} className="absolute inset-0 bg-black/75 backdrop-blur-md" />
          <motion.div
            role="dialog" aria-modal="true" aria-label={title}
            className={cn("panel relative z-10 max-h-[92vh] w-full overflow-y-auto rounded-t-3xl p-5 sm:rounded-3xl sm:p-7", wide ? "max-w-5xl" : "max-w-2xl")}
            initial={{ opacity: 0, y: 50, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: .98 }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
          >
            <div className="mb-6 flex items-start justify-between gap-5">
              <div>
                {kicker && <Eyebrow className="mb-2">{kicker}</Eyebrow>}
                <h2 className="text-2xl font-medium tracking-[-0.04em] sm:text-3xl">{title}</h2>
              </div>
              <button onClick={onClose} aria-label="Close" className="rounded-full border border-white/10 p-2 text-white/50 transition hover:bg-white/10 hover:text-white"><X size={17} /></button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Toast({ message, onDone }: { message: string | null; onDone: () => void }) {
  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(onDone, 3600);
    return () => window.clearTimeout(timer);
  }, [message, onDone]);
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: .98 }}
          className="fixed bottom-5 left-1/2 z-[120] flex w-[calc(100%-32px)] max-w-md -translate-x-1/2 items-center gap-3 rounded-2xl border border-acid/25 bg-[#171b12]/95 p-4 text-sm text-white/85 shadow-2xl backdrop-blur-xl"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-acid text-[#11140c]"><Check size={14} strokeWidth={3} /></span>
          <span className="flex-1">{message}</span>
          <button onClick={onDone} className="text-white/40 hover:text-white" aria-label="Dismiss notification"><X size={15} /></button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 55, rotateX: 5 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: .12 }}
      transition={{ duration: .8, delay, ease: [0.16, 1, 0.3, 1] }}
    >{children}</motion.div>
  );
}

export function EmptyState({ children }: { children: ReactNode }) {
  return <div className="rounded-xl border border-dashed border-white/10 p-8 text-center font-mono text-xs leading-relaxed text-white/40">{children}</div>;
}

export function InlineLink({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return <button onClick={onClick} className="group inline-flex items-center gap-1.5 text-xs text-acid/80 hover:text-acid">{children}<ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></button>;
}
