import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Asterisk, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { features } from "../data";
import type { Feature, ModuleId } from "../types";
import { Button, Eyebrow, Modal, Reveal, Tag } from "./UI";

export default function FeatureAtlas({ navigate }: { navigate: (id: ModuleId) => void }) {
  const [selected, setSelected] = useState<Feature | null>(null);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => features.filter((f) => {
    const feasibility = filter === "all" || filter === "green" && f.tag.startsWith("🟢") || filter === "yellow" && f.tag.startsWith("🟡") || filter === "red" && f.tag.startsWith("🔴");
    return feasibility && `${f.name} ${f.short} ${f.lore}`.toLowerCase().includes(query.toLowerCase());
  }), [filter, query]);
  const counts = { green: features.filter((f) => f.tag.startsWith("🟢")).length, yellow: features.filter((f) => f.tag.startsWith("🟡")).length, red: features.filter((f) => f.tag.startsWith("🔴")).length };

  const launch = (feature: Feature) => {
    setSelected(null);
    navigate(feature.module);
    document.getElementById("console")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="vision-atlas" className="relative border-t border-white/[0.07] bg-[#0c0e0b] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="tech-grid pointer-events-none absolute inset-0 opacity-25" />
      <div className="relative mx-auto max-w-[1600px]">
        <Reveal className="grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
          <div><Eyebrow className="mb-4">Phase 01 + 02 / Dream recklessly. Label honestly.</Eyebrow><h2 className="max-w-4xl text-[clamp(2.8rem,6.4vw,6.7rem)] font-medium leading-[.88] tracking-[-0.07em]">Eighteen ways to<br /><span className="text-outline">outgrow yourself.</span></h2></div>
          <div className="lg:pb-2"><p className="max-w-lg text-sm leading-relaxed text-white/45">Some of this ships on a weekend. Some needs a patient team and excellent evals. Some requires rewriting physics, markets, or the definition of a person.</p><p className="mt-3 text-sm text-white/75">The labels tell you which is which.</p><div className="mt-6 flex flex-wrap gap-2"><span className="rounded-full border border-acid/15 bg-acid/[0.04] px-3 py-2 font-mono text-[9px] text-acid/75">🟢 {counts.green} build now</span><span className="rounded-full border border-amber-300/15 bg-amber-300/[0.04] px-3 py-2 font-mono text-[9px] text-amber-200/70">🟡 {counts.yellow} with effort</span><span className="rounded-full border border-rose-400/15 bg-rose-400/[0.04] px-3 py-2 font-mono text-[9px] text-rose-200/70">🔴 {counts.red} sci-fi</span></div></div>
        </Reveal>

        <Reveal className="mt-12 flex flex-col gap-3 border-y border-white/[0.07] py-4 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-2 overflow-x-auto">{[{ id: "all", label: "All 18" }, { id: "green", label: "🟢 Now" }, { id: "yellow", label: "🟡 Effort" }, { id: "red", label: "🔴 Fantasy" }].map((f) => <button key={f.id} onClick={() => setFilter(f.id)} className={`shrink-0 rounded-full border px-4 py-2 font-mono text-[9px] uppercase tracking-[0.1em] transition ${filter === f.id ? "border-acid/30 bg-acid/[0.06] text-acid" : "border-white/[0.08] text-white/35 hover:text-white/70"}`}>{f.label}</button>)}</div>
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 md:w-64"><Search size={13} className="text-white/30" /><input aria-label="Search inventions" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search the impossible…" className="w-full bg-transparent py-2.5 text-xs focus:outline-none" /></div>
        </Reveal>

        <motion.div layout className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((feature, i) => <motion.button layout key={feature.id} initial={{ opacity: 0, y: 35, rotateX: -6 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} exit={{ opacity: 0, scale: .94, filter: "blur(5px)" }} viewport={{ once: true }} transition={{ delay: Math.min(i * .035, .25), layout: { type: "spring", stiffness: 200, damping: 25 } }} onClick={() => setSelected(feature)} className="group relative min-h-[280px] overflow-hidden rounded-2xl border border-white/[0.075] bg-white/[0.018] p-5 text-left transition-colors hover:border-white/20 hover:bg-white/[0.035] sm:p-6">
              <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-10" style={{ backgroundColor: feature.accent }} />
              <div className="relative flex items-start justify-between"><span className="font-mono text-[10px] tracking-[0.12em]" style={{ color: feature.accent }}>{feature.number}</span><ArrowUpRight size={16} className="text-white/20 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white/70" /></div>
              <h3 className="relative mt-8 text-2xl font-medium leading-[1.05] tracking-[-0.045em] text-white/85">{feature.name}</h3><p className="relative mt-3 text-xs leading-relaxed text-white/40">{feature.short}</p>
              <div className="relative mt-7"><Tag label={feature.tag} compact /></div>
              <div className="absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-500 group-hover:w-full" style={{ backgroundColor: feature.accent }} />
            </motion.button>)}
          </AnimatePresence>
        </motion.div>
        {filtered.length === 0 && <div className="mt-6 rounded-2xl border border-dashed border-white/10 p-16 text-center text-sm text-white/35">No invention matches that slice of reality.</div>}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.name ?? "Invention"} kicker={selected ? `Invention ${selected.number} / product mythology` : undefined}>
        {selected && <div><div className="mb-5"><Tag label={selected.tag} /></div><p className="text-lg font-medium leading-snug tracking-[-0.025em]" style={{ color: selected.accent }}>{selected.short}</p><p className="mt-5 text-sm leading-[1.8] text-white/55">{selected.lore}</p><div className="mt-6 rounded-xl border border-white/[0.08] bg-white/[0.025] p-4"><div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-white/35"><Asterisk size={12} /> Honest build note</div><p className="mt-3 text-xs leading-relaxed text-white/55">{selected.buildNote}</p></div><div className="mt-6 flex flex-wrap items-center justify-between gap-3"><span className="font-mono text-[8px] uppercase tracking-[0.1em] text-white/25">Adjacent module / {selected.module}</span><Button onClick={() => launch(selected)}>{selected.tag.startsWith("🔴") ? "Explore adjacent simulation" : "Open interactive demo"}<ArrowRight size={13} /></Button></div></div>}
      </Modal>
    </section>
  );
}
