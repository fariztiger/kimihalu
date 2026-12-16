import { motion } from "framer-motion";
import { ArrowRight, Bookmark, Download, Eye, Radio, Radar, Search, Send, ShieldAlert, TrendingDown, TrendingUp } from "lucide-react";
import { useMemo, useState, type Dispatch, type SetStateAction } from "react";
import { timeNow, uid } from "../data";
import type { MissionState, ModuleId } from "../types";
import { Button, Eyebrow, Meter, Panel, Reveal } from "./UI";

const positions = [[50, 19], [73, 35], [67, 69], [29, 67], [23, 32], [48, 48]];

export default function Signals({ state, setState, notify, navigate }: { state: MissionState; setState: Dispatch<SetStateAction<MissionState>>; notify: (s: string) => void; navigate: (id: ModuleId) => void }) {
  const [selectedId, setSelectedId] = useState(state.signals[0]?.id ?? "");
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [scanning, setScanning] = useState(false);
  const [pinned, setPinned] = useState<string[]>([]);
  const selected = state.signals.find((s) => s.id === selectedId) ?? state.signals[0];
  const categories = ["All", ...Array.from(new Set(state.signals.map((s) => s.category)))];
  const filtered = useMemo(() => state.signals.filter((s) => (category === "All" || s.category === category) && `${s.title} ${s.description} ${s.matchedProject}`.toLowerCase().includes(query.toLowerCase())).sort((a, b) => b.strength - a.strength), [state.signals, category, query]);
  const matched = state.projects.find((p) => p.name === selected?.matchedProject);

  const scan = () => {
    setScanning(true);
    window.setTimeout(() => {
      setState((prev) => ({
        ...prev, scans: prev.scans + 1,
        signals: prev.signals.map((s, i) => ({ ...s, age: "just now", strength: Math.max(20, Math.min(99, s.strength + (i % 3 === 0 ? 2 : i % 3 === 1 ? -1 : 1))), delta: s.delta + (i % 2 ? -1 : 2) })),
        activities: [{ id: uid("act"), time: timeNow(), kind: "signal" as const, text: `Weak-Signal Weather refreshed ${prev.signals.length} source clusters with decay applied` }, ...prev.activities].slice(0, 30),
      }));
      setScanning(false); notify("Signal scan complete. Sources aged, strengths shifted, and deltas recalculated.");
    }, 1150);
  };

  const sendToOracle = () => {
    setState((prev) => ({ ...prev, messages: [...prev.messages, { id: uid("msg"), sender: "system" as const, time: timeNow(), text: `SIGNAL ATTACHED: ${selected.title} (${selected.strength}/100). Matched project: ${selected.matchedProject}. ${selected.description}` }], activities: [{ id: uid("act"), time: timeNow(), kind: "signal" as const, text: `${selected.title} attached to ORACLE-1 context` }, ...prev.activities].slice(0, 30) }));
    navigate("cofounder");
  };

  const exportBrief = () => {
    const text = `# Weak-Signal Brief: ${selected.title}\n\nStrength: ${selected.strength}/100\nDelta: ${selected.delta > 0 ? "+" : ""}${selected.delta}\nCategory: ${selected.category}\nSource cluster: ${selected.source}\nMatched project: ${selected.matchedProject}\n\n## Observation\n${selected.description}\n\n## Honest next step\nVerify with direct customer conversations. This cluster is a discovery prompt, not proof of demand.\n\nExported ${new Date().toLocaleString()} from MONOLITH / ONE.`;
    const url = URL.createObjectURL(new Blob([text], { type: "text/markdown" }));
    const a = document.createElement("a"); a.href = url; a.download = `${selected.id}-signal-brief.md`; a.click(); URL.revokeObjectURL(url);
    notify("Source-linked signal brief exported as Markdown.");
  };

  const spark = selected ? Array.from({ length: 12 }, (_, i) => Math.max(8, Math.min(94, selected.strength - selected.delta + (i * selected.delta) / 11 + Math.sin(i * 1.7 + selected.strength) * 7))) : [];

  return (
    <div className="space-y-5">
      <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><Eyebrow className="mb-3">Public-source discovery / source-linked synthetic fixtures</Eyebrow><h1 className="text-3xl font-medium tracking-[-0.055em] sm:text-4xl">Weak-Signal Weather<span className="text-[#facc15]">.</span></h1><p className="mt-2 max-w-xl text-sm leading-relaxed text-white/45">A Doppler radar for complaints, vocabulary shifts, pricing revolts, and ideas before they become expensive.</p></div>
        <div className="flex gap-2"><Button variant="outline" onClick={exportBrief}><Download size={13} /> Export brief</Button><Button onClick={scan} disabled={scanning}><Radar size={13} className={scanning ? "animate-spin" : ""} />{scanning ? "Scanning…" : "Refresh atmosphere"}</Button></div>
      </Reveal>

      <div className="grid gap-5 xl:grid-cols-[1.15fr_.85fr]">
        <Reveal>
          <Panel className="micro-grid relative min-h-[480px] overflow-hidden">
            <div className="absolute left-5 top-5 z-10"><Eyebrow>Live opportunity radar</Eyebrow><p className="mt-2 font-mono text-[8px] uppercase tracking-[0.1em] text-white/25">Select a node to inspect the evidence</p></div>
            <div className="absolute left-1/2 top-1/2 aspect-square w-[min(78%,410px)] -translate-x-1/2 -translate-y-1/2">
              {[0,1,2,3].map((i) => <div key={i} className="absolute rounded-full border border-[#facc15]/10" style={{ inset: `${i * 12.5}%` }} />)}
              <div className="absolute left-1/2 top-0 h-full w-px bg-[#facc15]/10" /><div className="absolute left-0 top-1/2 h-px w-full bg-[#facc15]/10" />
              <motion.div className="absolute inset-0 rounded-full" style={{ background: "conic-gradient(from 0deg, transparent 0deg, transparent 300deg, rgba(250,204,21,.12) 355deg, rgba(250,204,21,.4) 360deg)" }} animate={{ rotate: 360 }} transition={{ duration: scanning ? 1.3 : 7, repeat: Infinity, ease: "linear" }} />
              {state.signals.map((signal, i) => <motion.button key={signal.id} onClick={() => setSelectedId(signal.id)} className="group absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${positions[i % positions.length][0]}%`, top: `${positions[i % positions.length][1]}%` }} whileHover={{ scale: 1.2 }}><span className={`relative block rounded-full border-2 ${selected?.id === signal.id ? "h-5 w-5 border-[#facc15] bg-[#facc15]/30" : "h-3 w-3 border-[#facc15]/50 bg-[#facc15]/15"}`}><span className="absolute inset-0 animate-ping rounded-full bg-[#facc15]/15" /></span><span className={`absolute left-1/2 top-full mt-2 w-32 -translate-x-1/2 text-center font-mono text-[7px] uppercase leading-relaxed tracking-[0.08em] ${selected?.id === signal.id ? "text-[#facc15]" : "text-white/25 group-hover:text-white/60"}`}>{signal.matchedProject}<br />{signal.strength}</span></motion.button>)}
              <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#facc15]/25 bg-[#15150d]"><Radio size={17} className="text-[#facc15]" /></div>
            </div>
            <div className="absolute bottom-5 left-5 right-5 flex justify-between font-mono text-[8px] uppercase tracking-[0.12em] text-white/25"><span>Range / public web</span><span>{state.signals.length} clusters / scan {state.scans}</span><span className="text-[#facc15]/60">Atmosphere unstable</span></div>
          </Panel>
        </Reveal>

        <Reveal delay={.08}>
          {selected && <Panel className="flex h-full min-h-[480px] flex-col p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4"><div><div className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.14em] text-[#facc15]/70"><TrendingUp size={11} /> {selected.category} / {selected.age}</div><h2 className="mt-3 text-2xl font-medium leading-tight tracking-[-0.045em]">{selected.title}</h2></div><button onClick={() => setPinned((p) => p.includes(selected.id) ? p.filter((id) => id !== selected.id) : [...p, selected.id])} className={`rounded-full border p-2 ${pinned.includes(selected.id) ? "border-[#facc15]/40 text-[#facc15]" : "border-white/10 text-white/30"}`} aria-label="Pin signal"><Bookmark size={14} /></button></div>
            <div className="mt-5 flex items-end justify-between"><div><span className="text-4xl font-medium tracking-[-0.06em]">{selected.strength}</span><span className="text-lg text-white/25">/100</span><div className="mt-1 font-mono text-[8px] uppercase tracking-[0.12em] text-white/30">Signal strength</div></div><div className={`flex items-center gap-1 font-mono text-sm ${selected.delta >= 0 ? "text-acid" : "text-coral"}`}>{selected.delta >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}{selected.delta > 0 ? "+" : ""}{selected.delta}</div></div>
            <svg viewBox="0 0 300 70" preserveAspectRatio="none" className="mt-5 h-16 w-full"><path d={`M ${spark.map((v, i) => `${i * (300 / 11)},${70 - v * .65}`).join(" L ")}`} fill="none" stroke="#facc15" strokeWidth="1.5" vectorEffect="non-scaling-stroke" /><path d={`M ${spark.map((v, i) => `${i * (300 / 11)},${70 - v * .65}`).join(" L ")} L300,70 L0,70Z`} fill="rgba(250,204,21,.05)" /></svg>
            <p className="mt-3 text-xs leading-relaxed text-white/50">{selected.description}</p>
            <div className="mt-4 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3"><div className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.1em] text-white/30"><Eye size={11} /> Evidence cluster</div><div className="mt-2 text-xs text-white/60">{selected.source}</div><div className="mt-2 font-mono text-[8px] text-white/25">MATCHED TO: {selected.matchedProject} / {matched?.codename}</div></div>
            <Meter value={selected.strength} color="#facc15" className="mt-4" />
            <div className="mt-auto flex flex-wrap gap-2 pt-5"><Button onClick={sendToOracle}><Send size={12} /> Interrogate with ORACLE</Button>{matched?.status === "graveyard" && <Button variant="outline" onClick={() => navigate("graveyard")}>Open resurrection <ArrowRight size={12} /></Button>}</div>
          </Panel>}
        </Reveal>
      </div>

      <Reveal>
        <div className="mb-3 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between"><div className="flex gap-2 overflow-x-auto">{categories.map((c) => <button key={c} onClick={() => setCategory(c)} className={`shrink-0 rounded-full border px-3 py-2 font-mono text-[8px] uppercase tracking-[0.1em] ${category === c ? "border-[#facc15]/30 bg-[#facc15]/[0.07] text-[#facc15]" : "border-white/[0.08] text-white/35"}`}>{c}</button>)}</div><div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.025] px-3"><Search size={13} className="text-white/30" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter the atmosphere…" className="w-full bg-transparent py-2.5 text-xs focus:outline-none lg:w-48" /></div></div>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{filtered.map((signal) => <button key={signal.id} onClick={() => { setSelectedId(signal.id); window.scrollTo({ top: document.getElementById("console")?.offsetTop ?? 0, behavior: "smooth" }); }} className={`panel panel-hover p-4 text-left ${selected.id === signal.id ? "border-[#facc15]/25" : ""}`}><div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.1em] text-white/30"><span>{signal.category}</span><span className={signal.delta >= 0 ? "text-acid" : "text-coral"}>{signal.delta > 0 ? "+" : ""}{signal.delta}</span></div><h3 className="mt-3 text-sm font-medium leading-snug text-white/75">{signal.title}</h3><div className="mt-4 flex items-center justify-between"><span className="text-[10px] text-white/35">{signal.matchedProject}</span><span className="font-mono text-[9px] text-[#facc15]">{signal.strength}/100</span></div><Meter value={signal.strength} color="#facc15" className="mt-2" /></button>)}</div>
      </Reveal>
      <div className="flex items-start gap-2 rounded-xl border border-[#facc15]/10 bg-[#facc15]/[0.025] p-4 text-[10px] leading-relaxed text-white/35"><ShieldAlert size={13} className="mt-0.5 shrink-0 text-[#facc15]/60" /> Demo signals are authored fixtures, not live web claims. A real v1 should cite permitted sources and route every opportunity into direct customer verification.</div>
    </div>
  );
}
