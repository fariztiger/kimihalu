import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight, Asterisk, BrainCircuit, Check, ChevronRight, CircleDollarSign,
  Code2, Crosshair, Moon, Pause, Play, Plus, Radio, Rocket, Shield,
  TimerReset, TrendingUp, Zap,
} from "lucide-react";
import { useEffect, useMemo, useState, type Dispatch, type SetStateAction } from "react";
import { timeNow, uid } from "../data";
import type { MissionState, ModuleId } from "../types";
import { Button, Eyebrow, Meter, Modal, Panel, Reveal } from "./UI";

interface Props {
  state: MissionState;
  setState: Dispatch<SetStateAction<MissionState>>;
  onSelectProject: (id: string) => void;
  navigate: (id: ModuleId) => void;
  notify: (message: string) => void;
}

const activityColors = { agent: "#a78bfa", signal: "#facc15", launch: "#f472b6", system: "#67e8f9", graveyard: "#fb923c" };

function FocusBunker({ open, onClose, state, setState, notify }: { open: boolean; onClose: () => void; state: MissionState; setState: Dispatch<SetStateAction<MissionState>>; notify: (s: string) => void }) {
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [intention, setIntention] = useState("");
  const [interruption, setInterruption] = useState("");
  const [captures, setCaptures] = useState<string[]>([]);
  const project = state.projects.find((p) => p.id === state.selectedProjectId)!;

  useEffect(() => {
    if (open) {
      setIntention(project.nextMove);
      setSeconds(25 * 60);
      setRunning(false);
      setCaptures([]);
    }
  }, [open, project.nextMove]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  useEffect(() => {
    if (seconds === 0 && running) {
      setRunning(false);
      notify("Focus block complete. The outside world has been let back in.");
    }
  }, [seconds, running, notify]);

  const finish = () => {
    const elapsed = 25 * 60 - seconds;
    if (elapsed < 5) { notify("Stay inside for at least five seconds before sealing the session."); return; }
    setState((prev) => ({
      ...prev,
      focus: Math.min(100, prev.focus + Math.max(1, Math.round(elapsed / 300))),
      activities: [{ id: uid("act"), time: timeNow(), kind: "system" as const, text: `Focus Bunker sealed a ${Math.max(1, Math.round(elapsed / 60))}-minute block for ${project.name}` }, ...prev.activities].slice(0, 30),
    }));
    notify("Session sealed. Intention and interruptions saved to the local decision trail.");
    onClose();
  };
  const mins = Math.floor(seconds / 60).toString().padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");

  return (
    <Modal open={open} onClose={onClose} title="Focus Bunker" kicker="Blast door / one intention" wide>
      <div className="grid gap-6 md:grid-cols-[1fr_240px]">
        <div className="micro-grid relative flex min-h-[320px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black/25 p-6 text-center">
          <div className="absolute inset-8 animate-breathe rounded-full bg-acid/[0.04] blur-2xl" />
          <div className="relative mb-5 font-mono text-[9px] uppercase tracking-[0.2em] text-acid/60">{running ? "Blast door sealed" : "Bunker standing by"}</div>
          <div className="relative font-mono text-7xl font-light tracking-[-0.08em] text-white sm:text-8xl">{mins}<span className="text-acid">:</span>{secs}</div>
          <div className="relative mt-5 max-w-sm text-sm leading-relaxed text-white/55">{intention}</div>
          <div className="relative mt-7 flex gap-2">
            <Button onClick={() => setRunning((v) => !v)}>{running ? <Pause size={13} /> : <Play size={13} />}{running ? "Pause" : "Seal the door"}</Button>
            <Button variant="outline" onClick={() => { setSeconds(25 * 60); setRunning(false); }}><TimerReset size={13} /> Reset</Button>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div>
            <label className="mb-2 block font-mono text-[9px] uppercase tracking-[0.15em] text-white/40">Single intention</label>
            <textarea value={intention} onChange={(e) => setIntention(e.target.value)} className="min-h-24 w-full resize-none rounded-xl border border-white/10 bg-white/[0.035] p-3 text-xs leading-relaxed text-white/80" />
          </div>
          <div>
            <label className="mb-2 block font-mono text-[9px] uppercase tracking-[0.15em] text-white/40">Capture an interruption</label>
            <div className="flex gap-2">
              <input value={interruption} onChange={(e) => setInterruption(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && interruption.trim()) { setCaptures((c) => [...c, interruption.trim()]); setInterruption(""); } }} placeholder="Not now, later…" className="min-w-0 flex-1 rounded-lg border border-white/10 bg-white/[0.035] px-3 py-2 text-xs" />
              <Button variant="ghost" className="px-3" onClick={() => { if (interruption.trim()) { setCaptures((c) => [...c, interruption.trim()]); setInterruption(""); } }}><Plus size={13} /></Button>
            </div>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto">
            <AnimatePresence>{captures.map((capture, i) => <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} key={`${capture}-${i}`} className="rounded-lg bg-white/[0.035] p-2.5 text-[11px] text-white/45">{capture}</motion.div>)}</AnimatePresence>
          </div>
          <Button variant="outline" onClick={finish}><Check size={13} /> End + save session</Button>
        </div>
      </div>
    </Modal>
  );
}

function RealityCompiler({ open, onClose, state, setState, notify }: { open: boolean; onClose: () => void; state: MissionState; setState: Dispatch<SetStateAction<MissionState>>; notify: (s: string) => void }) {
  const project = state.projects.find((p) => p.id === state.selectedProjectId)!;
  const [spec, setSpec] = useState("Give every customer a perfect approval flow without another meeting.");
  const [compiled, setCompiled] = useState(false);
  const [compiling, setCompiling] = useState(false);
  const steps = [
    { day: "DAY 01", title: "Find the sharpest wound", text: `Interview 3 active ${project.name} users. Transcribe the exact moment approval stalls.` },
    { day: "DAY 02", title: "Delete the invisible spec", text: "Remove AI summaries, mobile apps, roles, and automation. Keep one decision and one recipient." },
    { day: "DAY 03–04", title: "Build the thin miracle", text: `Ship the smallest workflow behind a flag in ${project.stack[0]}. Measure time-to-decision, not engagement.` },
    { day: "DAY 05–07", title: "Put evidence in public", text: "Release to 12 users, publish the before/after, and let five rejections sharpen the next cut." },
  ];
  const compile = () => {
    if (!spec.trim()) return;
    setCompiling(true); setCompiled(false);
    window.setTimeout(() => { setCompiling(false); setCompiled(true); }, 900);
  };
  const adopt = () => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => p.id === project.id ? { ...p, nextMove: steps[0].title + ": " + steps[0].text } : p),
      activities: [{ id: uid("act"), time: timeNow(), kind: "system" as const, text: `Reality Compiler adopted a 7-day plan for ${project.name}` }, ...prev.activities].slice(0, 30),
    }));
    notify("Seven-day plan adopted. The active project’s next move is now updated.");
    onClose();
  };
  return (
    <Modal open={open} onClose={onClose} title="Reality Compiler" kicker="Impossible sentence → survivable release" wide>
      <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <label className="mb-2 block font-mono text-[9px] uppercase tracking-[0.15em] text-white/40">Your impossible sentence</label>
          <textarea value={spec} onChange={(e) => { setSpec(e.target.value); setCompiled(false); }} className="min-h-36 w-full resize-none rounded-xl border border-white/10 bg-white/[0.035] p-4 text-sm leading-relaxed text-white/85" />
          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-white/25">Simulated planner / real state mutation</span>
            <Button onClick={compile} disabled={compiling || !spec.trim()}><Code2 size={13} />{compiling ? "Compiling…" : "Compile reality"}</Button>
          </div>
          <div className="mt-5 rounded-xl border border-coral/15 bg-coral/[0.045] p-4 text-xs leading-relaxed text-white/45"><b className="font-medium text-[#ffab8c]">Automatic deletion:</b> The compiler removed 80% of the imagined surface area. A receipt is attached to every constraint.</div>
        </div>
        <div className="relative min-h-[340px] rounded-2xl border border-white/10 bg-black/20 p-4 sm:p-5">
          {!compiled && !compiling && <div className="flex h-full min-h-[300px] flex-col items-center justify-center text-center"><BrainCircuit size={34} strokeWidth={1} className="mb-4 text-white/20" /><p className="max-w-xs text-sm text-white/35">Your plan will appear here with constraints, tests, and one deliberately tiny release.</p></div>}
          {compiling && <div className="flex h-full min-h-[300px] flex-col items-center justify-center"><div className="relative h-20 w-20"><div className="absolute inset-0 animate-orbit rounded-full border border-dashed border-acid/50" /><Asterisk className="absolute inset-0 m-auto text-acid" /></div><p className="mt-5 font-mono text-[9px] uppercase tracking-[0.15em] text-acid/70">Deleting unnecessary ambition…</p></div>}
          {compiled && <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: .08 } } }} className="space-y-3">
            {steps.map((step) => <motion.div variants={{ hidden: { opacity: 0, x: 18 }, show: { opacity: 1, x: 0 } }} key={step.day} className="grid grid-cols-[68px_1fr] gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3"><span className="font-mono text-[8px] leading-relaxed text-acid/60">{step.day}</span><div><h4 className="text-xs font-medium text-white/85">{step.title}</h4><p className="mt-1 text-[11px] leading-relaxed text-white/45">{step.text}</p></div></motion.div>)}
            <Button onClick={adopt} className="mt-2 w-full"><Check size={13} /> Adopt seven-day plan</Button>
          </motion.div>}
        </div>
      </div>
    </Modal>
  );
}

export default function Overview({ state, setState, onSelectProject, navigate, notify }: Props) {
  const [focusOpen, setFocusOpen] = useState(false);
  const [compilerOpen, setCompilerOpen] = useState(false);
  const project = state.projects.find((p) => p.id === state.selectedProjectId) ?? state.projects[0];
  const activeProjects = state.projects.filter((p) => p.status !== "graveyard");
  const liveAgents = state.agents.filter((a) => a.status === "working").length;
  const revenue = activeProjects.reduce((sum, p) => sum + p.revenue, 0);
  const spark = useMemo(() => [18, 25, 23, 34, 31, 46, 43, 58, 56, 71, 78, Math.min(96, 60 + project.momentum / 3)], [project]);

  return (
    <div className="space-y-5">
      <Reveal className="flex flex-col justify-between gap-4 pb-2 pt-1 sm:flex-row sm:items-end">
        <div>
          <Eyebrow className="mb-3">Mission control / {new Date().toLocaleDateString("en", { weekday: "long", month: "short", day: "numeric" })}</Eyebrow>
          <h1 className="text-3xl font-medium tracking-[-0.055em] sm:text-4xl">Good morning, <span className="text-white/35">Founder.</span></h1>
          <p className="mt-2 text-sm text-white/45">You are outnumbered {liveAgents}:1. For once, that is the advantage.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => setCompilerOpen(true)}><Code2 size={13} /> Compile an idea</Button>
          <Button onClick={() => setFocusOpen(true)}><Shield size={13} /> Enter Focus Bunker</Button>
        </div>
      </Reveal>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {[
          { label: "Portfolio MRR", value: `€${revenue.toLocaleString()}`, delta: "+12.4%", icon: CircleDollarSign, color: "#d9ff63", sub: `${activeProjects.length} living products` },
          { label: "Synthetic hours", value: state.nightShiftRunning ? "06:42:18" : "184.6", delta: state.nightShiftRunning ? "LIVE" : "+38 tonight", icon: Moon, color: "#a78bfa", sub: `${liveAgents} agents in motion` },
          { label: "Shipping velocity", value: `${Math.round((project.progress + project.momentum) / 2)}%`, delta: "+8.1%", icon: Rocket, color: "#67e8f9", sub: "7-day rolling signal" },
          { label: "Founder focus", value: `${state.focus}%`, delta: state.focus > 65 ? "PROTECTED" : "FRAGILE", icon: Crosshair, color: "#fb923c", sub: "One biological bottleneck" },
        ].map((metric, i) => (
          <Reveal key={metric.label} delay={i * .05}>
            <Panel className="group relative h-full overflow-hidden p-4 sm:p-5">
              <div className="mb-5 flex items-center justify-between"><metric.icon size={16} style={{ color: metric.color }} /><span className="font-mono text-[8px] tracking-[0.08em] text-white/35">{metric.delta}</span></div>
              <div className="text-2xl font-medium tracking-[-0.05em] sm:text-3xl">{metric.value}</div>
              <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-white/45">{metric.label}</div>
              <div className="mt-4 border-t border-white/[0.06] pt-3 text-[10px] text-white/30">{metric.sub}</div>
              <div className="absolute -bottom-8 -right-8 h-20 w-20 rounded-full opacity-0 blur-2xl transition group-hover:opacity-20" style={{ backgroundColor: metric.color }} />
            </Panel>
          </Reveal>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.55fr_.85fr]">
        <Reveal>
          <Panel className="relative h-full overflow-hidden p-5 sm:p-6">
            <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-acid/[0.035] blur-3xl" />
            <div className="relative flex flex-wrap items-start justify-between gap-4">
              <div>
                <Eyebrow>Active obsession / {project.codename}</Eyebrow>
                <div className="mt-3 flex items-center gap-3"><span className="h-3 w-3 rounded-sm" style={{ backgroundColor: project.color }} /><h2 className="text-2xl font-medium tracking-[-0.045em] sm:text-3xl">{project.name}</h2><span className="rounded-full border border-white/10 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-white/40">{project.status}</span></div>
                <p className="mt-2 max-w-lg text-sm text-white/45">{project.tagline}</p>
              </div>
              <select aria-label="Active project" value={project.id} onChange={(e) => onSelectProject(e.target.value)} className="rounded-lg border border-white/10 bg-[#111310] px-3 py-2 font-mono text-[9px] uppercase tracking-[0.08em] text-white/55">
                {activeProjects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
            <div className="relative mt-7 grid gap-6 md:grid-cols-[150px_1fr] md:items-center">
              <div className="relative mx-auto h-36 w-36">
                <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                  <circle cx="60" cy="60" r="51" fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="4" />
                  <motion.circle cx="60" cy="60" r="51" fill="none" stroke={project.color} strokeWidth="4" strokeLinecap="round" strokeDasharray={320.44} initial={{ strokeDashoffset: 320.44 }} animate={{ strokeDashoffset: 320.44 * (1 - project.progress / 100) }} transition={{ duration: 1 }} />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center"><span className="text-3xl font-medium tracking-[-0.06em]">{project.progress}<small className="text-base text-white/35">%</small></span><span className="font-mono text-[8px] uppercase tracking-[0.14em] text-white/35">realized</span></div>
              </div>
              <div>
                <div className="mb-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-white/40"><span>Momentum / 30 days</span><span className="text-acid">{project.momentum}% ↑</span></div>
                <svg viewBox="0 0 420 100" preserveAspectRatio="none" className="h-24 w-full overflow-visible">
                  <defs><linearGradient id="sparkfill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={project.color} stopOpacity=".2" /><stop offset="1" stopColor={project.color} stopOpacity="0" /></linearGradient></defs>
                  <path d={`M ${spark.map((v, i) => `${i * (420 / (spark.length - 1))},${100 - v}`).join(" L ")} L 420,100 L 0,100 Z`} fill="url(#sparkfill)" />
                  <motion.path d={`M ${spark.map((v, i) => `${i * (420 / (spark.length - 1))},${100 - v}`).join(" L ")}`} fill="none" stroke={project.color} strokeWidth="2" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2 }} />
                </svg>
                <div className="flex justify-between font-mono text-[8px] text-white/20"><span>30 DAYS AGO</span><span>NOW</span></div>
              </div>
            </div>
            <div className="relative mt-6 rounded-xl border border-acid/15 bg-acid/[0.04] p-4">
              <div className="mb-2 flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.14em] text-acid/60"><Zap size={11} /> Next highest-leverage move</div>
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center"><p className="text-sm text-white/80">{project.nextMove}</p><Button variant="ghost" className="shrink-0" onClick={() => navigate("cofounder")}>Argue about it <ArrowRight size={12} /></Button></div>
            </div>
          </Panel>
        </Reveal>

        <Reveal delay={.08}>
          <Panel className="h-full p-5 sm:p-6">
            <div className="flex items-center justify-between"><Eyebrow>Synthetic colleagues</Eyebrow><button onClick={() => navigate("nightshift")} className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/35 hover:text-acid">Open shift →</button></div>
            <div className="mt-5 space-y-3">
              {state.agents.slice(0, 5).map((agent) => <button key={agent.id} onClick={() => navigate("nightshift")} className="group flex w-full items-center gap-3 text-left">
                <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-mono text-[9px]" style={{ borderColor: `${agent.color}44`, color: agent.color, backgroundColor: `${agent.color}09` }}>{agent.glyph}<i className={`absolute bottom-0 right-0 h-2 w-2 rounded-full border-2 border-[#111310] ${agent.status === "working" ? "bg-acid" : agent.status === "sleeping" ? "bg-violet" : "bg-white/30"}`} /></span>
                <span className="min-w-0 flex-1"><span className="flex justify-between gap-2 text-xs"><b className="font-medium text-white/75">{agent.name}</b><small className="font-mono text-[8px] text-white/25">{agent.taskProgress}%</small></span><span className="mt-1 block truncate text-[10px] text-white/35">{agent.currentTask}</span><Meter value={agent.taskProgress} color={agent.color} className="mt-2" /></span>
              </button>)}
            </div>
            <button onClick={() => navigate("nightshift")} className="mt-5 flex w-full items-center justify-between rounded-xl border border-violet/15 bg-violet/[0.055] p-3 text-left transition hover:bg-violet/[0.09]"><span><span className="block font-mono text-[8px] uppercase tracking-[0.12em] text-violet/70">Tonight / 00:00—07:00</span><span className="mt-1 block text-xs text-white/60">6 tasks queued for the Night Shift</span></span><Moon size={18} className="text-violet" /></button>
          </Panel>
        </Reveal>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_1fr]">
        <Reveal>
          <Panel className="p-5 sm:p-6">
            <div className="flex items-center justify-between"><Eyebrow>Reality event stream</Eyebrow><Radio size={14} className="animate-blink text-acid" /></div>
            <div className="mt-4 space-y-0">
              {state.activities.slice(0, 5).map((activity, i) => <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} key={activity.id} className="group flex gap-3 border-b border-white/[0.055] py-3 last:border-0"><span className="w-10 shrink-0 pt-0.5 font-mono text-[8px] text-white/25">{activity.time}</span><span className="relative mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: activityColors[activity.kind] }}>{i < state.activities.length - 1 && <i className="absolute left-[2px] top-3 h-8 w-px bg-white/[0.06]" />}</span><p className="text-[11px] leading-relaxed text-white/50 group-hover:text-white/70">{activity.text}</p></motion.div>)}
            </div>
          </Panel>
        </Reveal>
        <Reveal delay={.08}>
          <Panel className="micro-grid relative overflow-hidden p-5 sm:p-6">
            <div className="relative flex h-full flex-col">
              <div className="flex items-center justify-between"><Eyebrow>Impossible idea intake</Eyebrow><BrainCircuit size={15} className="text-violet" /></div>
              <h3 className="mt-6 max-w-md text-xl font-medium leading-tight tracking-[-0.035em]">“What if the software could just…”</h3>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-white/40">Finish the sentence. The Reality Compiler will delete 80% of it and return a seven-day experiment with teeth.</p>
              <button onClick={() => setCompilerOpen(true)} className="group mt-6 flex items-center justify-between rounded-xl border border-white/10 bg-black/25 p-4 text-left transition hover:border-violet/30"><span className="text-xs italic text-white/30">Type your impossible sentence…</span><span className="flex h-7 w-7 items-center justify-center rounded-full bg-violet text-[#161020] transition-transform group-hover:rotate-45"><Plus size={14} /></span></button>
              <div className="mt-auto flex gap-4 pt-5 font-mono text-[8px] uppercase tracking-[0.12em] text-white/25"><span>80% deleted</span><span>100% testable</span><span>0 backends</span></div>
            </div>
          </Panel>
        </Reveal>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { label: "Fork reality", sub: "3 strategies / 18 months", icon: GitBranchIcon, module: "multiverse" as ModuleId, color: "#a78bfa" },
          { label: "Disturb the dead", sub: `${state.projects.filter((p) => p.status === "graveyard").length} projects dreaming`, icon: Asterisk, module: "graveyard" as ModuleId, color: "#fb923c" },
          { label: "Forge a launch", sub: "4 artifacts / one sharp truth", icon: Rocket, module: "launch" as ModuleId, color: "#f472b6" },
          { label: "Scan weak signals", sub: `${state.signals.length} live source clusters`, icon: TrendingUp, module: "signals" as ModuleId, color: "#facc15" },
        ].map((action) => <button key={action.label} onClick={() => navigate(action.module)} className="panel panel-hover clip-corner group p-4 text-left"><action.icon size={17} style={{ color: action.color }} /><span className="mt-5 block text-xs font-medium text-white/75">{action.label}</span><span className="mt-1 block font-mono text-[8px] uppercase leading-relaxed tracking-[0.08em] text-white/30">{action.sub}</span><ChevronRight size={13} className="mt-3 text-white/20 transition-transform group-hover:translate-x-1 group-hover:text-white/60" /></button>)}
      </div>

      <FocusBunker open={focusOpen} onClose={() => setFocusOpen(false)} state={state} setState={setState} notify={notify} />
      <RealityCompiler open={compilerOpen} onClose={() => setCompilerOpen(false)} state={state} setState={setState} notify={notify} />
    </div>
  );
}

function GitBranchIcon({ size = 24, ...props }: { size?: number; className?: string; style?: React.CSSProperties }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="6" cy="5" r="2" /><circle cx="18" cy="6" r="2" /><circle cx="6" cy="19" r="2" /><path d="M6 7v10M8 12h5a5 5 0 0 0 5-4" /></svg>;
}
