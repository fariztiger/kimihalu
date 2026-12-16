import { motion } from "framer-motion";
import { CalendarClock, Check, Download, Eye, History, Save, Sparkles, Telescope, TrendingUp } from "lucide-react";
import { useMemo, useState, type Dispatch, type SetStateAction } from "react";
import { timeNow, uid } from "../data";
import type { MissionState } from "../types";
import { Button, Eyebrow, Meter, Panel, Reveal } from "./UI";

const decisions = [
  { id: "ship", name: "Ship the whole vision", note: "Maximum surface area, maximum learning, maximum maintenance." },
  { id: "narrow", name: "Narrow to one miracle", note: "Smaller story, faster evidence, fewer things to keep alive." },
  { id: "wait", name: "Wait for certainty", note: "Protect today’s energy, spend tomorrow’s momentum." },
];

export default function TimeTelescope({ state, setState, notify }: { state: MissionState; setState: Dispatch<SetStateAction<MissionState>>; notify: (s: string) => void }) {
  const [month, setMonth] = useState(6);
  const [decision, setDecision] = useState("narrow");
  const [saved, setSaved] = useState(false);
  const project = state.projects.find((p) => p.id === state.selectedProjectId) ?? state.projects[0];
  const universe = state.universes.find((u) => u.id === state.selectedUniverseId) ?? state.universes[0];

  const model = useMemo(() => {
    const base = Math.max(500, project.revenue || 1200);
    const strategyRate = universe.id === "moonshot" ? .19 : universe.id === "cult" ? .075 : .115;
    const decisionRate = decision === "ship" ? .035 : decision === "narrow" ? .015 : -.045;
    const rows = Array.from({ length: 13 }, (_, m) => {
      const delayPenalty = decision === "wait" ? Math.max(0, 4 - m) * .13 : 0;
      const noise = universe.id === "moonshot" ? Math.sin(m * 1.6) * .09 : Math.sin(m * 1.3) * .025;
      const revenue = Math.max(0, Math.round(base * Math.exp((strategyRate + decisionRate + noise - delayPenalty) * m)));
      const complexity = Math.min(100, Math.round(project.progress * .35 + m * (decision === "ship" ? 4.8 : decision === "narrow" ? 1.6 : .4) + (universe.id === "moonshot" ? m * 1.8 : 0)));
      const focus = Math.max(8, Math.min(100, Math.round(state.focus + (decision === "narrow" ? 8 : decision === "wait" ? -8 : -2) - complexity * .24 + (decision === "narrow" ? m * .8 : -m * .5))));
      const users = Math.max(project.users, Math.round(Math.max(20, project.users) * Math.exp((strategyRate * .65 + decisionRate) * m)));
      const regret = Math.max(4, Math.min(98, Math.round((decision === "wait" ? 20 + m * 5.2 : decision === "ship" ? 8 + complexity * .55 : 12 + Math.max(0, 6 - m) * 2) + (100 - focus) * .16)));
      return { month: m, revenue, complexity, focus, users, regret };
    });
    return rows;
  }, [project, universe, decision, state.focus]);

  const current = model[month];
  const maxRevenue = Math.max(...model.map((r) => r.revenue));
  const point = (value: number, m: number, max: number) => `${40 + m * 48},${210 - (value / max) * 160}`;
  const revenuePath = model.map((r) => point(r.revenue, r.month, maxRevenue)).join(" L ");
  const focusPath = model.map((r) => point(r.focus, r.month, 100)).join(" L ");
  const futureQuote = decision === "wait" ? `I called it research. It was actually ${month * 4} weeks of very elaborate hiding.` : decision === "ship" ? `The launch worked. Then every feature we shipped became a tiny animal we had to feed forever.` : `The narrow version felt embarrassingly small. It was also the first version customers could explain without me.`;

  const saveMemo = () => {
    const text = `TIME TELESCOPE MEMO / ${project.name}: At month ${month}, “${decisions.find((d) => d.id === decision)?.name}” projects €${current.revenue.toLocaleString()} MRR, ${current.focus}% focus, and ${current.regret}% modeled regret. Future-self note: ${futureQuote}`;
    setState((prev) => ({ ...prev, messages: [...prev.messages, { id: uid("msg"), sender: "system" as const, time: timeNow(), text }], activities: [{ id: uid("act"), time: timeNow(), kind: "system" as const, text: `A month-${month} future memo was saved to ${project.name}'s decision context` }, ...prev.activities].slice(0, 30) }));
    setSaved(true); notify("Future memo saved into ORACLE-1’s project context and the local event stream.");
  };

  const exportCSV = () => {
    const csv = `month,revenue_eur,users,founder_focus_pct,complexity_pct,regret_pct\n${model.map((r) => `${r.month},${r.revenue},${r.users},${r.focus},${r.complexity},${r.regret}`).join("\n")}`;
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a"); a.href = url; a.download = `${project.id}-12-month-scenario.csv`; a.click(); URL.revokeObjectURL(url);
    notify("All thirteen scenario snapshots exported as CSV with formulas’ outputs.");
  };

  return (
    <div className="space-y-5">
      <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><Eyebrow className="mb-3">Decision telescope / assumptions made visible</Eyebrow><h1 className="text-3xl font-medium tracking-[-0.055em] sm:text-4xl">Time Telescope<span className="text-violet">.</span></h1><p className="mt-2 max-w-xl text-sm leading-relaxed text-white/45">Scrub the next twelve months. Watch cash, complexity, attention, and regret bend around one decision.</p></div>
        <Button variant="outline" onClick={exportCSV}><Download size={13} /> Export scenario / CSV</Button>
      </Reveal>

      <Reveal className="grid gap-3 md:grid-cols-3">
        {decisions.map((d) => <button key={d.id} onClick={() => { setDecision(d.id); setSaved(false); }} className={`panel p-4 text-left transition ${decision === d.id ? "border-violet/35 bg-violet/[0.045]" : "hover:border-white/20"}`}><div className="flex items-center justify-between"><span className="text-sm font-medium text-white/75">{d.name}</span><span className={`flex h-5 w-5 items-center justify-center rounded-full border ${decision === d.id ? "border-violet bg-violet text-[#111]" : "border-white/15"}`}>{decision === d.id && <Check size={11} />}</span></div><p className="mt-2 text-[11px] leading-relaxed text-white/35">{d.note}</p></button>)}
      </Reveal>

      <Reveal>
        <Panel className="relative overflow-hidden p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3"><div><Eyebrow>{project.name} / {universe.name} / 12-month fork</Eyebrow><p className="mt-2 text-xs text-white/40">Illustrative exponential scenario model—not a forecast or financial advice.</p></div><div className="flex gap-5 font-mono text-[8px] uppercase tracking-[0.1em] text-white/35"><span className="flex items-center gap-2"><i className="h-1.5 w-4 bg-acid" /> Revenue</span><span className="flex items-center gap-2"><i className="h-1.5 w-4 bg-violet" /> Focus</span></div></div>
          <div className="relative mt-5 overflow-x-auto">
            <svg viewBox="0 0 660 245" className="min-w-[620px] w-full">
              {[50,90,130,170,210].map((y) => <line key={y} x1="40" x2="616" y1={y} y2={y} stroke="rgba(255,255,255,.055)" />)}
              <defs><linearGradient id="timefill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9ff63" stopOpacity=".13" /><stop offset="1" stopColor="#d9ff63" stopOpacity="0" /></linearGradient></defs>
              <path d={`M ${revenuePath} L 616,210 L40,210Z`} fill="url(#timefill)" />
              <motion.path key={revenuePath} d={`M ${revenuePath}`} fill="none" stroke="#d9ff63" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: .7 }} />
              <motion.path key={focusPath} d={`M ${focusPath}`} fill="none" stroke="#a78bfa" strokeWidth="1.5" strokeDasharray="5 5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: .7 }} />
              <line x1={40 + month * 48} x2={40 + month * 48} y1="28" y2="215" stroke="rgba(255,255,255,.28)" strokeDasharray="3 4" />
              <circle cx={40 + month * 48} cy={210 - (current.revenue / maxRevenue) * 160} r="5" fill="#d9ff63" stroke="#111" strokeWidth="2" />
              <circle cx={40 + month * 48} cy={210 - (current.focus / 100) * 160} r="4" fill="#a78bfa" stroke="#111" strokeWidth="2" />
              {model.map((r) => <text key={r.month} x={40 + r.month * 48} y="233" textAnchor="middle" fill={month === r.month ? "#eff1e8" : "rgba(255,255,255,.25)"} fontSize="8" fontFamily="DM Mono">M{r.month}</text>)}
            </svg>
            <input aria-label="Future month" type="range" min="0" max="12" value={month} onChange={(e) => { setMonth(Number(e.target.value)); setSaved(false); }} className="mt-1 w-full min-w-[620px]" />
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-5">
            {[{ label: "Projected MRR", value: `€${current.revenue.toLocaleString()}`, color: "#d9ff63" }, { label: "Active users", value: current.users.toLocaleString(), color: "#67e8f9" }, { label: "Founder focus", value: `${current.focus}%`, color: "#a78bfa" }, { label: "Complexity", value: `${current.complexity}%`, color: "#fb923c" }, { label: "Modeled regret", value: `${current.regret}%`, color: "#fb7b53" }].map((m) => <div key={m.label} className="rounded-xl border border-white/[0.07] bg-black/15 p-3"><div className="text-xl font-medium tracking-[-0.04em]" style={{ color: m.color }}>{m.value}</div><div className="mt-1 font-mono text-[7px] uppercase tracking-[0.1em] text-white/30">Month {month} / {m.label}</div></div>)}
          </div>
        </Panel>
      </Reveal>

      <div className="grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
        <Reveal>
          <Panel className="micro-grid relative overflow-hidden p-5 sm:p-6"><div className="relative"><div className="flex items-center justify-between"><Eyebrow>Transmission from future, poorer you</Eyebrow><Telescope size={16} className="text-violet" /></div><blockquote className="mt-6 text-xl font-medium leading-snug tracking-[-0.035em] text-white/80 sm:text-2xl">“{futureQuote}”</blockquote><div className="mt-5 flex items-center gap-3 font-mono text-[8px] uppercase tracking-[0.1em] text-white/30"><CalendarClock size={12} /> Month {month} / alternate memory / confidence low</div><Button onClick={saveMemo} disabled={saved} className="mt-6">{saved ? <Check size={13} /> : <Save size={13} />}{saved ? "Memo saved to context" : "Save memo to ORACLE-1"}</Button></div></Panel>
        </Reveal>
        <Reveal delay={.08}>
          <Panel className="p-5 sm:p-6"><div className="flex items-center justify-between"><Eyebrow>Retrospective lens</Eyebrow><History size={15} className="text-white/30" /></div><div className="mt-5 space-y-4">{universe.events.slice(0, 4).map((event, i) => <div key={event.month} className="flex gap-3"><span className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${i === 0 ? "border-violet/40 text-violet" : "border-white/10 text-white/25"}`}>{i === 0 ? <Sparkles size={9} /> : <TrendingUp size={9} />}</span><div><div className="font-mono text-[8px] uppercase tracking-[0.1em] text-white/30">{event.month} / {event.kind}</div><p className="mt-1 text-[11px] leading-relaxed text-white/50">{event.text}</p></div></div>)}</div><div className="mt-5 border-t border-white/[0.07] pt-4"><div className="mb-2 flex justify-between font-mono text-[8px] uppercase tracking-[0.1em] text-white/30"><span>Decision regret</span><span>{current.regret}%</span></div><Meter value={current.regret} color="#fb7b53" /></div></Panel>
        </Reveal>
      </div>
      <div className="flex items-start gap-2 text-[10px] leading-relaxed text-white/30"><Eye size={12} className="mt-0.5 shrink-0" /> Inputs: selected project, selected universe, founder focus, strategy growth rate, and decision penalties. Change any of them and the entire timeline recalculates.</div>
    </div>
  );
}
