import { motion } from "framer-motion";
import { Check, Coffee, Download, FileText, Moon, Pause, Send, Sparkles, Sun, Zap } from "lucide-react";
import { useEffect, useMemo, useState, type Dispatch, type SetStateAction } from "react";
import { nightShiftTasks, timeNow, uid } from "../data";
import type { MissionState } from "../types";
import { Button, Eyebrow, Meter, Modal, Panel, Reveal } from "./UI";

export default function NightShift({ state, setState, notify }: { state: MissionState; setState: Dispatch<SetStateAction<MissionState>>; notify: (s: string) => void }) {
  const [selectedId, setSelectedId] = useState("mara");
  const [reportOpen, setReportOpen] = useState(false);
  const [directive, setDirective] = useState("");
  const [elapsed, setElapsed] = useState(0);
  const selected = state.agents.find((a) => a.id === selectedId) ?? state.agents[0];
  const running = state.nightShiftRunning;

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setElapsed((e) => e + 1);
      setState((prev) => {
        let completedName = "";
        const nextAgents = prev.agents.map((agent) => {
          if (agent.status !== "working") return agent;
          const speed = agent.id === "patch" ? 4 : agent.id === "rex" ? 2 : 3;
          const next = Math.min(100, agent.taskProgress + speed);
          if (next >= 100 && agent.taskProgress < 100) completedName = agent.name;
          return { ...agent, taskProgress: next, energy: Math.max(8, agent.energy - .35), status: next >= 100 ? "idle" as const : "working" as const, completed: next >= 100 && agent.taskProgress < 100 ? agent.completed + 1 : agent.completed };
        });
        const stillWorking = nextAgents.some((a) => a.status === "working");
        return {
          ...prev,
          agents: nextAgents,
          nightShiftRunning: stillWorking,
          projects: completedName ? prev.projects.map((p) => p.id === nextAgents.find((a) => a.name === completedName)?.projectId ? { ...p, progress: Math.min(100, p.progress + 1), momentum: Math.min(100, p.momentum + 1) } : p) : prev.projects,
          activities: completedName ? [{ id: uid("act"), time: timeNow(), kind: "agent" as const, text: `${completedName} completed a Night Shift artifact and entered the review queue` }, ...prev.activities].slice(0, 30) : prev.activities,
        };
      });
    }, 1100);
    return () => window.clearInterval(timer);
  }, [running, setState]);

  const toggleShift = () => {
    if (running) {
      setState((prev) => ({ ...prev, nightShiftRunning: false, agents: prev.agents.map((a) => a.status === "working" ? { ...a, status: "idle" as const } : a) }));
      notify("Night Shift paused. Agent progress has been preserved locally.");
    } else {
      setElapsed(0);
      setState((prev) => ({
        ...prev, nightShiftRunning: true, nightShiftStartedAt: Date.now(),
        agents: prev.agents.map((a) => ({ ...a, status: "working" as const, taskProgress: a.taskProgress >= 100 ? 0 : a.taskProgress, energy: Math.max(a.energy, 45) })),
        activities: [{ id: uid("act"), time: timeNow(), kind: "agent" as const, text: "Night Shift clocked in: six agents entered the accelerated local simulation" }, ...prev.activities].slice(0, 30),
      }));
      notify("Night Shift started. One second here simulates eight minutes of work.");
    }
  };

  const assign = () => {
    if (!directive.trim()) return;
    setState((prev) => ({ ...prev, agents: prev.agents.map((a) => a.id === selected.id ? { ...a, currentTask: directive.trim(), taskProgress: 0, status: "working" as const } : a) }));
    notify(`${selected.name} accepted the new directive. Progress reset to zero.`); setDirective("");
  };

  const report = useMemo(() => {
    const done = state.agents.filter((a) => a.taskProgress >= 100).length;
    const lines = state.agents.map((agent) => {
      const task = nightShiftTasks.find((t) => t.agentId === agent.id);
      return `### ${agent.name} — ${agent.role}\nStatus: ${agent.taskProgress}% / ${agent.status}\nAssignment: ${agent.currentTask}\nExpected artifact: ${task?.artifact ?? "Custom directive output"}\nEnergy remaining: ${Math.round(agent.energy)}%\n`;
    });
    return `# MONOLITH / ONE — Morning Shift Report\n\n${new Date().toLocaleString()}\n\n${done}/6 artifacts complete. ${state.agents.reduce((s, a) => s + (a.taskProgress >= 100 ? 1 : 0), 0)} items await human review.\n\n${lines.join("\n")}\n## Founder review rule\nNo generated artifact is shipped automatically. Inspect evidence, reject sludge, and keep the biological human accountable.\n`;
  }, [state.agents]);

  const downloadReport = () => {
    const url = URL.createObjectURL(new Blob([report], { type: "text/markdown" }));
    const a = document.createElement("a"); a.href = url; a.download = "monolith-morning-report.md"; a.click(); URL.revokeObjectURL(url);
    notify("Morning report exported as Markdown.");
  };

  const hours = Math.floor(elapsed * 8 / 60).toString().padStart(2, "0");
  const mins = (elapsed * 8 % 60).toString().padStart(2, "0");
  const completed = state.agents.filter((a) => a.taskProgress >= 100).length;

  return (
    <div className="space-y-5">
      <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><Eyebrow className="mb-3">Autonomous labor / accelerated local simulation</Eyebrow><h1 className="text-3xl font-medium tracking-[-0.055em] sm:text-4xl">The Night Shift<span className="text-violet">.</span></h1><p className="mt-2 max-w-xl text-sm leading-relaxed text-white/45">Six strange colleagues. Six concrete artifacts. One exhausted biological founder, finally off the clock.</p></div>
        <div className="flex gap-2"><Button variant="outline" onClick={() => setReportOpen(true)}><FileText size={13} /> Morning report</Button><Button onClick={toggleShift}>{running ? <Pause size={13} /> : <Moon size={13} />}{running ? "Pause shift" : "Start Night Shift"}</Button></div>
      </Reveal>

      <Reveal>
        <Panel className={`relative overflow-hidden p-5 transition-colors sm:p-6 ${running ? "border-violet/25" : ""}`}>
          <div className={`absolute inset-0 bg-[radial-gradient(circle_at_75%_50%,rgba(167,139,250,.1),transparent_35%)] transition-opacity ${running ? "opacity-100" : "opacity-0"}`} />
          <div className="relative grid gap-5 md:grid-cols-[1fr_auto_1fr] md:items-center">
            <div><div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-violet/70"><span className={`h-1.5 w-1.5 rounded-full ${running ? "animate-blink bg-acid" : "bg-white/20"}`} />{running ? "Shift in progress" : "Shift standing by"}</div><p className="mt-2 text-sm text-white/50">{running ? "Your agents are producing reviewable artifacts. Nothing auto-ships." : "Queued work begins from each agent’s current progress and energy."}</p></div>
            <div className="text-left md:text-center"><div className="font-mono text-4xl font-light tracking-[-0.06em] sm:text-5xl">{hours}<span className="text-violet">:</span>{mins}</div><div className="mt-1 font-mono text-[8px] uppercase tracking-[0.16em] text-white/25">Simulated time elapsed</div></div>
            <div className="flex gap-7 md:justify-end"><div><div className="text-2xl font-medium tracking-[-0.05em]">{completed}<span className="text-white/25">/6</span></div><div className="font-mono text-[8px] uppercase tracking-[0.1em] text-white/30">Artifacts ready</div></div><div><div className="text-2xl font-medium tracking-[-0.05em]">{Math.round(state.agents.reduce((s, a) => s + a.energy, 0) / 6)}%</div><div className="font-mono text-[8px] uppercase tracking-[0.1em] text-white/30">Collective energy</div></div></div>
          </div>
          <div className="relative mt-5 h-1 overflow-hidden rounded-full bg-white/[0.06]"><motion.div className="h-full bg-gradient-to-r from-violet to-acid" animate={{ width: `${state.agents.reduce((s, a) => s + a.taskProgress, 0) / 6}%` }} /></div>
          <div className="relative mt-2 flex justify-between font-mono text-[8px] uppercase tracking-[0.1em] text-white/20"><span>00:00 / Clock in</span><span>1 sec = 8 simulated minutes</span><span>07:00 / Human review</span></div>
        </Panel>
      </Reveal>

      <div className="grid gap-5 xl:grid-cols-[1fr_340px]">
        <Reveal className="grid gap-3 sm:grid-cols-2">
          {state.agents.map((agent) => {
            const project = state.projects.find((p) => p.id === agent.projectId);
            return <motion.button layout key={agent.id} onClick={() => setSelectedId(agent.id)} className={`panel panel-hover relative overflow-hidden p-4 text-left sm:p-5 ${selected.id === agent.id ? "border-white/25" : ""}`}>
              <div className="flex items-start justify-between gap-3"><span className="relative flex h-11 w-11 items-center justify-center rounded-full border font-mono text-[10px]" style={{ borderColor: `${agent.color}44`, color: agent.color, backgroundColor: `${agent.color}09` }}>{agent.glyph}<i className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[#111310] ${agent.status === "working" ? "animate-blink bg-acid" : agent.status === "sleeping" ? "bg-violet" : "bg-white/30"}`} /></span><div className="text-right"><div className="font-mono text-[8px] uppercase tracking-[0.12em]" style={{ color: agent.color }}>{agent.status}</div><div className="mt-1 font-mono text-[8px] text-white/25">{agent.completed} lifetime artifacts</div></div></div>
              <h3 className="mt-4 text-base font-medium tracking-[-0.03em]">{agent.name}</h3><div className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-white/35">{agent.role} / {project?.name}</div>
              <p className="mt-4 min-h-9 text-[11px] leading-relaxed text-white/50">{agent.currentTask}</p>
              <div className="mt-4 flex justify-between font-mono text-[8px] uppercase tracking-[0.1em] text-white/30"><span>Task progress</span><span>{agent.taskProgress}%</span></div><Meter value={agent.taskProgress} color={agent.color} className="mt-2" />
              <div className="mt-4 flex items-center gap-2 border-t border-white/[0.06] pt-3"><Zap size={10} style={{ color: agent.color }} /><div className="h-1 flex-1 overflow-hidden rounded-full bg-white/[0.06]"><div className="h-full rounded-full bg-white/20" style={{ width: `${agent.energy}%` }} /></div><span className="font-mono text-[8px] text-white/25">{Math.round(agent.energy)} energy</span></div>
              {agent.taskProgress >= 100 && <motion.div initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }} className="absolute right-4 top-16 flex h-6 w-6 items-center justify-center rounded-full bg-acid text-[#11140c]"><Check size={12} strokeWidth={3} /></motion.div>}
            </motion.button>;
          })}
        </Reveal>

        <Reveal delay={.08}>
          <Panel className="sticky top-24 overflow-hidden">
            <div className="micro-grid relative p-5 pb-6" style={{ backgroundColor: `${selected.color}08` }}><div className="flex items-center gap-4"><span className="flex h-14 w-14 items-center justify-center rounded-full border font-mono text-sm" style={{ borderColor: `${selected.color}55`, color: selected.color }}>{selected.glyph}</span><div><h2 className="text-xl font-medium tracking-[-0.04em]">{selected.name}</h2><p className="mt-1 font-mono text-[8px] uppercase tracking-[0.12em] text-white/35">{selected.role}</p></div></div><p className="mt-5 text-xs italic leading-relaxed text-white/45">“{selected.quirk}”</p></div>
            <div className="p-5">
              <Eyebrow>Specialty</Eyebrow><p className="mt-3 text-xs leading-relaxed text-white/55">{selected.specialty}</p>
              <div className="mt-5 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4"><div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.12em] text-white/35"><span>Expected artifact</span><FileText size={12} /></div><p className="mt-3 text-xs leading-relaxed text-white/65">{nightShiftTasks.find((t) => t.agentId === selected.id)?.artifact}</p></div>
              <div className="mt-5"><label className="mb-2 block font-mono text-[9px] uppercase tracking-[0.12em] text-white/35">Give a new directive</label><textarea value={directive} onChange={(e) => setDirective(e.target.value)} placeholder={`Ask ${selected.name} to…`} className="min-h-20 w-full resize-none rounded-xl border border-white/10 bg-black/20 p-3 text-xs leading-relaxed text-white/75 placeholder:text-white/20" /><Button variant="outline" onClick={assign} disabled={!directive.trim()} className="mt-2 w-full"><Send size={12} /> Assign to {selected.name.split(" ")[0]}</Button></div>
              <div className="mt-5 flex items-center gap-2 font-mono text-[8px] uppercase leading-relaxed tracking-[0.08em] text-white/25"><Coffee size={12} /> Human approval required before shipping</div>
            </div>
          </Panel>
        </Reveal>
      </div>

      <Modal open={reportOpen} onClose={() => setReportOpen(false)} title="Morning report" kicker="Generated from current agent state" wide>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-acid/15 bg-acid/[0.04] p-4"><div className="flex items-center gap-3"><Sun size={19} className="text-acid" /><div><div className="text-sm text-white/80">{completed} of 6 artifacts ready for review</div><div className="mt-1 text-[10px] text-white/35">Nothing was deployed or sent to customers.</div></div></div><Button onClick={downloadReport}><Download size={13} /> Export .md</Button></div>
        <div className="grid gap-3 sm:grid-cols-2">{state.agents.map((agent) => <div key={agent.id} className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4"><div className="flex items-center justify-between"><span className="text-sm font-medium" style={{ color: agent.color }}>{agent.name}</span><span className="font-mono text-[9px] text-white/35">{agent.taskProgress}%</span></div><p className="mt-3 text-xs leading-relaxed text-white/50">{agent.currentTask}</p><div className="mt-3 border-t border-white/[0.06] pt-3 text-[10px] leading-relaxed text-white/35">{nightShiftTasks.find((t) => t.agentId === agent.id)?.artifact}</div></div>)}</div>
        <div className="mt-5 flex items-center gap-2 text-[10px] text-white/35"><Sparkles size={12} className="text-violet" /> Review evidence, reject sludge, and keep the biological human accountable.</div>
      </Modal>
    </div>
  );
}
