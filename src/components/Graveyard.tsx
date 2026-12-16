import { AnimatePresence, motion } from "framer-motion";
import { Archive, ArrowRight, Check, Download, Ghost, Radar, RotateCcw, Search, Skull, Sparkles, TrendingUp } from "lucide-react";
import { useMemo, useState, type Dispatch, type SetStateAction } from "react";
import { timeNow, uid } from "../data";
import type { MissionState, Project } from "../types";
import { Button, Eyebrow, Meter, Modal, Panel, Reveal, Tag } from "./UI";

const rituals = [
  { id: "signal", name: "Seven-day signal test", description: "No code. Recreate the promise, interview 10 people, and demand three explicit commitments.", next: "Run a 7-day resurrection test: 10 interviews, 3 commitments, zero new features" },
  { id: "tiny", name: "Return as a tiny tool", description: "Keep one workflow, delete the platform, and rebuild only after someone asks twice.", next: "Resurrect as a single-workflow micro-tool; keep the original platform sealed" },
  { id: "open", name: "Open-source the remains", description: "Package the useful organ, write the honest postmortem, and invite a new maintainer.", next: "Publish the postmortem and open-source the most useful self-contained module" },
];

export default function Graveyard({ state, setState, notify, onSelectProject }: { state: MissionState; setState: Dispatch<SetStateAction<MissionState>>; notify: (s: string) => void; onSelectProject: (id: string) => void }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [scanning, setScanning] = useState(false);
  const [ritualProject, setRitualProject] = useState<Project | null>(null);
  const [ritual, setRitual] = useState("signal");
  const [resurrecting, setResurrecting] = useState(false);
  const dead = state.projects.filter((p) => p.status === "graveyard");
  const filtered = useMemo(() => dead.filter((p) => {
    const matches = `${p.name} ${p.category} ${p.deathReason}`.toLowerCase().includes(query.toLowerCase());
    if (!matches) return false;
    if (filter === "hot") return (p.resurrectionScore ?? 0) >= 85;
    if (filter === "shipped") return p.progress >= 70;
    if (filter === "ancient") return Number(p.buriedAt?.slice(0, 4)) <= 2024;
    return true;
  }).sort((a, b) => (b.resurrectionScore ?? 0) - (a.resurrectionScore ?? 0)), [dead, query, filter]);

  const scan = () => {
    setScanning(true);
    window.setTimeout(() => {
      setState((prev) => ({
        ...prev, scans: prev.scans + 1,
        projects: prev.projects.map((p) => p.status === "graveyard" ? { ...p, resurrectionScore: Math.max(35, Math.min(98, (p.resurrectionScore ?? 60) + (p.id === "postscript" ? 3 : p.id === "almanac" ? 2 : -1))) } : p),
        signals: prev.signals.map((s) => ({ ...s, strength: Math.min(99, s.strength + (s.matchedProject === "Postscript" ? 2 : 0)), age: "just now" })),
        activities: [{ id: uid("act"), time: timeNow(), kind: "graveyard" as const, text: `Necromancer completed trend scan #${prev.scans + 1}: Postscript strengthened, old assumptions decayed` }, ...prev.activities].slice(0, 30),
      }));
      setScanning(false); notify("Trend scan complete. Resurrection scores and signal ages have been updated.");
    }, 1100);
  };

  const resurrect = () => {
    if (!ritualProject) return;
    const rite = rituals.find((r) => r.id === ritual)!;
    setResurrecting(true);
    window.setTimeout(() => {
      setState((prev) => ({
        ...prev,
        resurrected: prev.resurrected + 1,
        projects: prev.projects.map((p) => p.id === ritualProject.id ? { ...p, status: "building" as const, momentum: Math.max(45, p.momentum), lastTouch: "just now", nextMove: rite.next, deathReason: undefined, buriedAt: undefined } : p),
        activities: [{ id: uid("act"), time: timeNow(), kind: "graveyard" as const, text: `${ritualProject.name} rose from the graveyard via “${rite.name}”` }, ...prev.activities].slice(0, 30),
      }));
      onSelectProject(ritualProject.id);
      setResurrecting(false); setRitualProject(null);
      notify(`${ritualProject.name} is alive again, with a deliberately smaller next move.`);
    }, 1250);
  };

  const memorial = (project: Project) => {
    const text = `# ${project.name}: A Memorial\n\n${project.tagline}\n\nBuried: ${project.buriedAt}\nProgress at death: ${project.progress}%\nPeak users: ${project.users}\nLifetime revenue: €${project.revenue}\n\n## Thesis\n${project.description}\n\n## Cause of death\n${project.deathReason}\n\n## Why it might return\n${project.trendMatch}\nResurrection match: ${project.resurrectionScore}%\n\n## Preserved stack\n${project.stack.join(", ")}\n\nExported from MONOLITH / ONE. The dead owe you nothing.`;
    const url = URL.createObjectURL(new Blob([text], { type: "text/markdown" }));
    const a = document.createElement("a"); a.href = url; a.download = `${project.id}-memorial.md`; a.click(); URL.revokeObjectURL(url);
    notify(`${project.name} memorial exported with thesis, mistakes, and resurrection evidence.`);
  };

  return (
    <div className="space-y-5">
      <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><Eyebrow className="mb-3">Archive of abandoned futures / {dead.length} organisms preserved</Eyebrow><h1 className="text-3xl font-medium tracking-[-0.055em] sm:text-4xl">The Graveyard<span className="text-coral">.</span></h1><p className="mt-2 max-w-xl text-sm leading-relaxed text-white/45">Your dead side projects are not failures. They are expensive research waiting for better weather.</p></div>
        <Button onClick={scan} disabled={scanning}><Radar size={13} className={scanning ? "animate-spin" : ""} />{scanning ? "Listening for signals…" : `Scan trends / #${state.scans + 1}`}</Button>
      </Reveal>

      <Reveal>
        <Panel className="micro-grid relative overflow-hidden p-5 sm:p-6">
          <div className="absolute right-[8%] top-[-60px] h-52 w-52 animate-breathe rounded-full bg-coral/[0.06] blur-3xl" />
          <div className="relative grid gap-6 md:grid-cols-[1fr_auto] md:items-center"><div><div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-coral/70"><Ghost size={13} /> Necromancer status / dreaming</div><p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/50">Every corpse retains its thesis, stack, customer language, cause of death, and unfinished code. Trend matches are invitations to test—not commands to rebuild.</p></div><div className="flex gap-8"><div><div className="text-3xl font-medium tracking-[-0.05em]">{state.resurrected}</div><div className="mt-1 font-mono text-[8px] uppercase tracking-[0.12em] text-white/30">Resurrected</div></div><div><div className="text-3xl font-medium tracking-[-0.05em]">{dead.length ? Math.round(dead.reduce((s, p) => s + (p.resurrectionScore ?? 0), 0) / dead.length) : 0}%</div><div className="mt-1 font-mono text-[8px] uppercase tracking-[0.12em] text-white/30">Mean signal</div></div></div></div>
        </Panel>
      </Reveal>

      <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.025] px-3 sm:max-w-xs"><Search size={14} className="text-white/30" /><input aria-label="Search graveyard" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search the deceased…" className="min-w-0 flex-1 bg-transparent py-2.5 text-xs text-white/75 placeholder:text-white/25 focus:outline-none" /></div>
        <div className="flex gap-2 overflow-x-auto">{[{ id: "all", label: "All remains" }, { id: "hot", label: "85%+ match" }, { id: "shipped", label: "Nearly shipped" }, { id: "ancient", label: "Ancient" }].map((f) => <button key={f.id} onClick={() => setFilter(f.id)} className={`shrink-0 rounded-full border px-3 py-2 font-mono text-[8px] uppercase tracking-[0.1em] transition ${filter === f.id ? "border-coral/30 bg-coral/10 text-[#ffab8c]" : "border-white/[0.08] text-white/35 hover:text-white/65"}`}>{f.label}</button>)}</div>
      </Reveal>

      <motion.div layout className="grid gap-4 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => {
            const signal = state.signals.find((s) => s.matchedProject === project.name);
            return <motion.article layout key={project.id} initial={{ opacity: 0, y: 35, rotateX: -8 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} exit={{ opacity: 0, y: -80, scale: .85, filter: "blur(8px)" }} transition={{ delay: i * .06, layout: { type: "spring", stiffness: 180, damping: 24 } }} className="panel group relative overflow-hidden rounded-t-[80px] rounded-b-2xl p-5 pt-8 sm:p-6 sm:pt-10">
              <div className="absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2" style={{ background: `linear-gradient(90deg,transparent,${project.color}55,transparent)` }} />
              <div className="flex items-start justify-between"><span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/20"><Skull size={19} strokeWidth={1.2} style={{ color: project.color }} /></span><div className="text-right"><div className="font-mono text-2xl" style={{ color: project.color }}>{project.resurrectionScore}%</div><div className="font-mono text-[7px] uppercase tracking-[0.12em] text-white/25">Resonance</div></div></div>
              <div className="mt-6 font-mono text-[8px] uppercase tracking-[0.14em] text-white/30">{project.codename} / buried {project.buriedAt}</div><h2 className="mt-2 text-2xl font-medium tracking-[-0.05em]">{project.name}</h2><p className="mt-1 text-xs italic text-white/40">{project.tagline}</p>
              <Meter value={project.resurrectionScore ?? 0} color={project.color} className="mt-5" />
              <div className="mt-5 rounded-xl border border-white/[0.07] bg-black/15 p-4"><div className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.12em] text-coral/60"><Archive size={11} /> Cause of death</div><p className="mt-2 text-[11px] leading-relaxed text-white/45">{project.deathReason}</p></div>
              <div className="mt-4"><div className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.12em] text-acid/60"><TrendingUp size={11} /> New weather</div><p className="mt-2 text-[11px] leading-relaxed text-white/55">{project.trendMatch}</p>{signal && <p className="mt-2 font-mono text-[8px] leading-relaxed text-white/25">SOURCE: {signal.source} / SIGNAL {signal.strength}</p>}</div>
              <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4"><button onClick={() => memorial(project)} className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-white/30 hover:text-white"><Download size={11} /> Memorial</button><Button variant="ghost" onClick={() => { setRitualProject(project); setRitual("signal"); }}>Resurrect <RotateCcw size={12} /></Button></div>
            </motion.article>;
          })}
        </AnimatePresence>
      </motion.div>
      {filtered.length === 0 && <Panel className="p-10 text-center"><Ghost size={28} className="mx-auto text-white/20" /><p className="mt-4 text-sm text-white/45">No corpses match this filter.</p><p className="mt-1 text-xs text-white/25">{dead.length === 0 ? "Everything has been resurrected. Please go make some new mistakes." : "Try another query or let the dead rest."}</p></Panel>}

      <Reveal><Panel className="flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center"><div><Eyebrow>Product Afterlife Trust</Eyebrow><p className="mt-2 max-w-xl text-xs leading-relaxed text-white/45">Prefer a kinder ending? Every memorial export includes a postmortem and preserved stack—the first step toward open-source handoff or funded maintenance.</p></div><Tag label="🟡 Buildable with effort" /></Panel></Reveal>

      <Modal open={!!ritualProject} onClose={() => { if (!resurrecting) setRitualProject(null); }} title={`Resurrect ${ritualProject?.name ?? "project"}`} kicker="Choose constraints before choosing nostalgia" wide>
        {ritualProject && <div className="relative overflow-hidden">
          <AnimatePresence>{resurrecting && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#10120f]/95"><motion.div animate={{ y: [30, -10, 0], rotate: [-8, 4, 0], opacity: [0, 1, 1] }} transition={{ duration: 1.1 }}><Ghost size={58} strokeWidth={1} style={{ color: ritualProject.color }} /></motion.div><p className="mt-5 font-mono text-[9px] uppercase tracking-[0.2em] text-white/50">Reversing premature death…</p></motion.div>}</AnimatePresence>
          <div className="grid gap-5 md:grid-cols-[.75fr_1.25fr]"><div className="rounded-2xl border border-white/[0.07] bg-black/20 p-5"><div className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/30">Resurrection evidence</div><div className="mt-3 text-4xl font-medium tracking-[-0.06em]" style={{ color: ritualProject.color }}>{ritualProject.resurrectionScore}%</div><p className="mt-4 text-xs leading-relaxed text-white/50">{ritualProject.trendMatch}</p><div className="mt-5 border-t border-white/[0.07] pt-4"><div className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/30">Do not repeat</div><p className="mt-2 text-[11px] leading-relaxed text-coral/65">{ritualProject.deathReason}</p></div></div>
            <div><div className="space-y-2">{rituals.map((r) => <button key={r.id} onClick={() => setRitual(r.id)} className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left transition ${ritual === r.id ? "border-acid/30 bg-acid/[0.05]" : "border-white/[0.07] hover:border-white/20"}`}><span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${ritual === r.id ? "border-acid bg-acid text-[#111]" : "border-white/20"}`}>{ritual === r.id && <Check size={11} />}</span><span><span className="block text-sm text-white/80">{r.name}</span><span className="mt-1 block text-[11px] leading-relaxed text-white/40">{r.description}</span></span></button>)}</div><Button onClick={resurrect} disabled={resurrecting} className="mt-4 w-full"><Sparkles size={13} /> Begin resurrection <ArrowRight size={13} /></Button><p className="mt-3 text-center font-mono text-[8px] uppercase leading-relaxed tracking-[0.08em] text-white/25">Changes portfolio status to building / selects the project / persists locally</p></div></div>
        </div>}
      </Modal>
    </div>
  );
}
