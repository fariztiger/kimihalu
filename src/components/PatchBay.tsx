import { useMemo, useState, type Dispatch, type SetStateAction } from "react";
import { Bug, Check, CircleAlert, CircleCheck, FlaskConical, Play, RotateCcw, ShieldAlert, Users } from "lucide-react";
import { timeNow, uid } from "../data";
import type { MissionState } from "../types";
import { Button, EmptyState, Eyebrow, Meter, Panel, Reveal } from "./UI";

type Finding = {
  id: string;
  title: string;
  severity: "critical" | "high" | "medium";
  area: string;
  detail: string;
  status: "open" | "fixed";
};

const initialFindings: Finding[] = [
  { id: "bug-01", title: "Onboarding loses the selected project after refresh", severity: "high", area: "Project setup", detail: "A simulated returning user lands in the default workspace instead of the project they chose.", status: "open" },
  { id: "bug-02", title: "Empty search results have no next step", severity: "medium", area: "Discovery", detail: "The empty state leaves a first-time user unsure whether to change a filter or create a project.", status: "open" },
  { id: "bug-03", title: "Narrow viewport clips the action menu", severity: "medium", area: "Responsive layout", detail: "At small mobile widths, the final menu action is pushed beyond the visible panel.", status: "open" },
];

const personas = [
  { name: "Impatient first-timer", glyph: "01", goal: "Create a project without reading a guide", friction: "Looks for a clear first action and skips long explanations.", color: "#d9ff63" },
  { name: "Keyboard-first operator", glyph: "02", goal: "Move between tools without leaving the keyboard", friction: "Expects visible shortcuts and predictable focus order.", color: "#67e8f9" },
  { name: "Cautious returner", glyph: "03", goal: "Pick up where the last session ended", friction: "Needs saved state and a clear way to recover from mistakes.", color: "#c4b5fd" },
];

export default function PatchBay({ state, setState, notify }: { state: MissionState; setState: Dispatch<SetStateAction<MissionState>>; notify: (message: string) => void }) {
  const [findings, setFindings] = useState(initialFindings);
  const [activeTab, setActiveTab] = useState<"bugs" | "users">("bugs");
  const [running, setRunning] = useState(false);
  const [runCount, setRunCount] = useState(0);
  const [selectedPersona, setSelectedPersona] = useState(0);
  const openCount = findings.filter((finding) => finding.status === "open").length;
  const selectedProject = state.projects.find((project) => project.id === state.selectedProjectId);
  const coverage = useMemo(() => Math.min(100, 62 + runCount * 9), [runCount]);

  const runSuite = () => {
    if (running) return;
    setRunning(true);
    window.setTimeout(() => {
      setRunCount((count) => count + 1);
      setRunning(false);
      notify("Local demo suite finished. Findings are illustrative fixtures, not tests against a live product.");
    }, 900);
  };

  const toggleFinding = (id: string) => {
    const finding = findings.find((item) => item.id === id);
    if (!finding) return;
    const nextStatus = finding.status === "open" ? "fixed" : "open";
    setFindings((current) => current.map((item) => item.id === id ? { ...item, status: nextStatus } : item));
    setState((current) => ({
      ...current,
      activities: [{ id: uid("act"), time: timeNow(), kind: "system" as const, text: `${finding.title} marked ${nextStatus} in the local Patch Bay` }, ...current.activities].slice(0, 30),
    }));
    notify(`${finding.title} marked ${nextStatus}. This demo change is local to this session.`);
  };

  const resetFixtures = () => {
    setFindings(initialFindings);
    setRunCount(0);
    notify("Patch Bay demo fixtures restored.");
  };

  return (
    <div className="space-y-5">
      <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Eyebrow className="mb-3">Local QA / illustrative fixtures, no network calls</Eyebrow>
          <h1 className="text-3xl font-medium tracking-[-0.055em] sm:text-4xl">Patch Bay<span className="text-[#67e8f9]">.</span></h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/45">A tiny bug triage desk and synthetic-user petri dish. Find the rough edges before they become someone else’s first impression.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={resetFixtures}><RotateCcw size={12} /> Reset fixtures</Button>
          <Button onClick={runSuite} disabled={running}><Play size={12} className={running ? "animate-pulse" : ""} />{running ? "Running…" : "Run demo suite"}</Button>
        </div>
      </Reveal>

      <div className="grid gap-3 sm:grid-cols-3">
        <Reveal><Panel className="p-4"><div className="flex items-center justify-between"><Eyebrow>Open findings</Eyebrow><Bug size={15} className="text-[#67e8f9]" /></div><div className="mt-4 text-3xl tracking-tight">{openCount}<span className="ml-2 text-sm text-white/25">/ {findings.length}</span></div><p className="mt-1 text-[10px] text-white/35">Illustrative issues in this workspace</p></Panel></Reveal>
        <Reveal delay={.06}><Panel className="p-4"><div className="flex items-center justify-between"><Eyebrow>Demo coverage</Eyebrow><FlaskConical size={15} className="text-[#67e8f9]" /></div><div className="mt-4 text-3xl tracking-tight">{coverage}<span className="ml-1 text-sm text-white/25">%</span></div><Meter value={coverage} color="#67e8f9" className="mt-3" /><p className="mt-2 text-[10px] text-white/35">A visual counter, not measured test coverage</p></Panel></Reveal>
        <Reveal delay={.12}><Panel className="p-4"><div className="flex items-center justify-between"><Eyebrow>Selected workspace</Eyebrow><Users size={15} className="text-[#67e8f9]" /></div><div className="mt-4 truncate text-lg tracking-tight">{selectedProject?.name ?? "No project selected"}</div><p className="mt-1 text-[10px] text-white/35">{selectedProject?.codename ?? "Choose a project in Mission Control"}</p></Panel></Reveal>
      </div>

      <Reveal>
        <div className="mb-4 flex gap-2 border-b border-white/[0.08]">
          <button onClick={() => setActiveTab("bugs")} className={`flex items-center gap-2 border-b-2 px-3 py-3 font-mono text-[9px] uppercase tracking-[0.12em] ${activeTab === "bugs" ? "border-[#67e8f9] text-[#67e8f9]" : "border-transparent text-white/35 hover:text-white/65"}`}><Bug size={12} /> Bug triage</button>
          <button onClick={() => setActiveTab("users")} className={`flex items-center gap-2 border-b-2 px-3 py-3 font-mono text-[9px] uppercase tracking-[0.12em] ${activeTab === "users" ? "border-[#67e8f9] text-[#67e8f9]" : "border-transparent text-white/35 hover:text-white/65"}`}><Users size={12} /> Synthetic users</button>
        </div>

        {activeTab === "bugs" ? (
          <div className="space-y-3">
            {findings.map((finding) => {
              const severityColor = finding.severity === "high" || finding.severity === "critical" ? "#fb7185" : "#facc15";
              return <Panel key={finding.id} className={`p-4 transition ${finding.status === "fixed" ? "opacity-60" : ""}`}>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <div className="flex min-w-0 flex-1 gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border" style={{ borderColor: `${severityColor}30`, color: severityColor, backgroundColor: `${severityColor}0a` }}>{finding.status === "fixed" ? <Check size={14} /> : <CircleAlert size={14} />}</span>
                    <div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h2 className={`text-sm font-medium ${finding.status === "fixed" ? "line-through text-white/40" : "text-white/80"}`}>{finding.title}</h2><span className="rounded-full border px-2 py-1 font-mono text-[7px] uppercase tracking-[0.1em]" style={{ borderColor: `${severityColor}35`, color: severityColor }}>{finding.severity}</span></div><p className="mt-2 text-xs leading-relaxed text-white/40">{finding.detail}</p><div className="mt-3 font-mono text-[8px] uppercase tracking-[0.1em] text-white/25">{finding.area} · {finding.id}</div></div>
                  </div>
                  <Button variant={finding.status === "fixed" ? "outline" : "ghost"} onClick={() => toggleFinding(finding.id)}>{finding.status === "fixed" ? <><RotateCcw size={11} /> Reopen</> : <><CircleCheck size={11} /> Mark fixed</>}</Button>
                </div>
              </Panel>;
            })}
            {findings.length === 0 && <EmptyState>No demo findings are loaded.</EmptyState>}
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-[.8fr_1.2fr]">
            <div className="space-y-2">{personas.map((persona, index) => <button key={persona.glyph} onClick={() => setSelectedPersona(index)} className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${selectedPersona === index ? "border-[#67e8f9]/30 bg-[#67e8f9]/[0.04]" : "border-white/[0.08] hover:border-white/20"}`}><span className="flex h-9 w-9 items-center justify-center rounded-lg border font-mono text-[9px]" style={{ borderColor: `${persona.color}40`, color: persona.color }}>{persona.glyph}</span><span className="min-w-0 flex-1"><span className="block truncate text-xs text-white/75">{persona.name}</span><span className="mt-1 block truncate font-mono text-[8px] uppercase tracking-[0.08em] text-white/30">Synthetic profile</span></span></button>)}</div>
            <Panel className="min-h-52 p-5">
              <div className="flex items-start justify-between gap-4"><div><Eyebrow>Scenario / {personas[selectedPersona].glyph}</Eyebrow><h2 className="mt-3 text-xl tracking-tight text-white/85">{personas[selectedPersona].name}</h2></div><Users size={18} style={{ color: personas[selectedPersona].color }} /></div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2"><div><div className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/30">Their goal</div><p className="mt-2 text-sm leading-relaxed text-white/65">{personas[selectedPersona].goal}</p></div><div><div className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/30">Likely friction</div><p className="mt-2 text-sm leading-relaxed text-white/45">{personas[selectedPersona].friction}</p></div></div>
              <div className="mt-5 flex items-start gap-2 rounded-xl border border-[#67e8f9]/10 bg-[#67e8f9]/[0.025] p-3 text-[10px] leading-relaxed text-white/35"><ShieldAlert size={12} className="mt-0.5 shrink-0 text-[#67e8f9]/60" />Synthetic personas are prompts for discussion, not user research or evidence of customer behavior.</div>
            </Panel>
          </div>
        )}
      </Reveal>

      <div className="flex items-start gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 text-[10px] leading-relaxed text-white/35"><ShieldAlert size={13} className="mt-0.5 shrink-0 text-white/40" />This module runs entirely in your browser. Fixture edits are temporary; use real issue reports and observed user sessions before making product decisions.</div>
    </div>
  );
}
