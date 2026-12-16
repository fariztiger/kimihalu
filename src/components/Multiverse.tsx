import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, ChevronLeft, GitFork, Minus, Orbit, Skull, Sparkles, TrendingUp, Users, Wallet, Zap } from "lucide-react";
import { useState, type Dispatch, type SetStateAction } from "react";
import { createUniverses, timeNow, uid } from "../data";
import type { MissionState, Universe } from "../types";
import { Button, Eyebrow, Meter, Panel, Reveal } from "./UI";

const council = [
  { name: "You, but rested", role: "The disciplined clone", color: "#d9ff63" },
  { name: "You, but solvent", role: "The wealthy clone", color: "#67e8f9" },
  { name: "You, after the launch", role: "The burned-out clone", color: "#fb923c" },
  { name: "You, with nothing to prove", role: "The free clone", color: "#a78bfa" },
  { name: "You, who sold too early", role: "The exit-wounded clone", color: "#f472b6" },
  { name: "You, who never launched", role: "The cautionary clone", color: "#67e8f9" },
  { name: "You, with a full life", role: "The calendar-poor clone", color: "#facc15" },
];

function voteFor(universe: Universe, index: number) {
  if (index === 0) return universe.id === "bootstrap" ? { vote: "YES", text: "This buys back your Tuesdays. I count that as a unicorn outcome." } : { vote: "ABSTAIN", text: "Show me the attention budget. Growth that eats every morning is a hidden loss." };
  if (index === 1) return universe.id === "moonshot" ? { vote: "YES", text: "The upside is real, but only if the runway survives the ambiguity. Ring-fence nine months." } : universe.id === "cult" ? { vote: "YES", text: "One hundred believers at a fair price is a sound balance sheet, not a small ambition." } : { vote: "NO", text: "The revenue is calmer, but I do not see a category being born here." };
  if (index === 2) return universe.id === "moonshot" ? { vote: "NO", text: "I remember this universe. The waitlist was thrilling. The support queue was not." } : { vote: "YES", text: "There are fewer simultaneous fires here. Keep it that way on purpose." };
  if (index === 3) return universe.id === "cult" ? { vote: "YES", text: "You know these people by name. You are building trust instead of performing scale." } : universe.id === "bootstrap" ? { vote: "YES", text: "A useful, profitable tool needs no permission to be enough." } : { vote: "ABSTAIN", text: "Are you choosing the moonshot, or choosing the story you get to tell at parties?" };
  if (index === 4) return universe.id === "moonshot" ? { vote: "YES", text: "Keep enough ownership and optionality to discover what this becomes. I still wonder what my small exit prevented." } : { vote: "ABSTAIN", text: "A calm company is a complete outcome. Just do not confuse my exit regret with your strategy." };
  if (index === 5) return universe.id === "bootstrap" ? { vote: "YES", text: "This reaches customers before certainty becomes another hiding place. Please launch before I recognize myself." } : universe.id === "cult" ? { vote: "YES", text: "Twenty invitations are small enough to send today. Begin there, before the ritual becomes research." } : { vote: "NO", text: "The manifesto is seductive. I have written twelve. Ship the embarrassing workflow first." };
  return universe.id === "moonshot" ? { vote: "NO", text: "My calendar contains people who will not attend the category-defining launch. Protect their hours in the model." } : { vote: "YES", text: "This strategy leaves room for dinner, sleep, and a life that does not need to be optimized into content." };
}

export default function Multiverse({ state, setState, notify }: { state: MissionState; setState: Dispatch<SetStateAction<MissionState>>; notify: (s: string) => void }) {
  const [ambition, setAmbition] = useState(50);
  const [forking, setForking] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const project = state.projects.find((p) => p.id === state.selectedProjectId) ?? state.projects[0];
  const selected = state.universes.find((u) => u.id === state.selectedUniverseId) ?? state.universes[0];

  const fork = () => {
    setForking(true); setCollapsed(false);
    window.setTimeout(() => {
      setState((prev) => ({ ...prev, universes: createUniverses(project, ambition), activities: [{ id: uid("act"), time: timeNow(), kind: "system" as const, text: `Three ${project.name} realities recalculated at ${ambition}% ambition` }, ...prev.activities].slice(0, 30) }));
      setForking(false); notify("Three adjacent realities recalculated. Assumptions changed; destiny did not.");
    }, 950);
  };

  const converge = () => {
    setCollapsed(true);
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => p.id === project.id ? { ...p, nextMove: `${selected.strategy}: ${selected.events[0].text}` } : p),
      activities: [{ id: uid("act"), time: timeNow(), kind: "system" as const, text: `${project.name} converged on ${selected.name}: ${selected.strategy}` }, ...prev.activities].slice(0, 30),
    }));
    notify(`${selected.name} is now the working strategy. The active project’s next move has changed.`);
  };

  return (
    <div className="space-y-5">
      <Reveal className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div><Eyebrow className="mb-3">Strategic scenario engine / not a crystal ball</Eyebrow><h1 className="text-3xl font-medium tracking-[-0.055em] sm:text-4xl">Parallel Universe Engine<span className="text-violet">.</span></h1><p className="mt-2 max-w-xl text-sm leading-relaxed text-white/45">Three strategies for {project.name}. Eighteen months of simulated cash, users, chaos, and avoidable regret.</p></div>
        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.025] p-3"><span className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/35">Ambition</span><input aria-label="Simulation ambition" type="range" min="0" max="100" value={ambition} onChange={(e) => setAmbition(Number(e.target.value))} className="w-28" /><span className="w-8 font-mono text-xs text-violet">{ambition}</span><Button onClick={fork} disabled={forking}><GitFork size={13} />{forking ? "Forking…" : "Refork"}</Button></div>
      </Reveal>

      <Reveal>
        <Panel className="relative overflow-hidden p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3"><div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-full border border-violet/25 bg-violet/[0.07]"><Orbit size={17} className={forking ? "animate-spin text-violet" : "text-violet"} /></span><div><div className="text-xs text-white/75">Reality fork / {project.codename}</div><div className="mt-1 font-mono text-[8px] uppercase tracking-[0.12em] text-white/30">Deterministic model + adjustable ambition / illustrative forecasts</div></div></div>{collapsed && <Button variant="outline" onClick={() => setCollapsed(false)}><ChevronLeft size={13} /> Reopen all forks</Button>}</div>
          <div className="mt-4 h-px bg-gradient-to-r from-acid via-violet to-coral opacity-25" />
          <AnimatePresence>{forking && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-20 flex items-center justify-center bg-[#0c0e0c]/90 backdrop-blur-sm"><div className="text-center"><div className="relative mx-auto h-24 w-48"><div className="absolute left-1/2 top-0 h-px w-24 origin-left -rotate-[25deg] bg-gradient-to-r from-violet to-transparent" /><div className="absolute left-1/2 top-1/2 h-px w-24 bg-gradient-to-r from-violet to-transparent" /><div className="absolute bottom-0 left-1/2 h-px w-24 origin-left rotate-[25deg] bg-gradient-to-r from-violet to-transparent" /><GitFork size={26} className="absolute left-[42%] top-[36%] animate-pulse text-violet" /></div><p className="mt-3 font-mono text-[9px] uppercase tracking-[0.2em] text-violet">Splitting this exact Tuesday…</p></div></motion.div>}</AnimatePresence>
        </Panel>
      </Reveal>

      <motion.div layout className={collapsed ? "grid gap-4" : "grid gap-4 lg:grid-cols-3"}>
        <AnimatePresence mode="popLayout">
          {(collapsed ? [selected] : state.universes).map((universe, index) => {
            const active = selected.id === universe.id;
            return <motion.button layout key={universe.id} initial={{ opacity: 0, scale: .9, rotateY: index === 0 ? -10 : 10 }} animate={{ opacity: 1, scale: 1, rotateY: 0 }} exit={{ opacity: 0, scale: .65, filter: "blur(10px)" }} transition={{ layout: { type: "spring", stiffness: 180, damping: 24 }, duration: .45 }} onClick={() => { if (!collapsed) setState((prev) => ({ ...prev, selectedUniverseId: universe.id })); }} className={`panel relative overflow-hidden p-5 text-left sm:p-6 ${active ? "border-white/25" : "border-white/[0.07]"}`} style={{ boxShadow: active ? `inset 0 0 70px ${universe.color}08` : undefined }}>
              <div className="absolute right-0 top-0 h-40 w-40 rounded-full opacity-[0.07] blur-3xl" style={{ backgroundColor: universe.color }} />
              <div className="relative flex items-start justify-between"><div><div className="font-mono text-[9px] uppercase tracking-[0.16em]" style={{ color: universe.color }}>{universe.name}</div><h2 className={`${collapsed ? "text-3xl sm:text-4xl" : "text-xl"} mt-3 max-w-md font-medium leading-tight tracking-[-0.045em]`}>{universe.strategy}</h2></div>{active && <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: universe.color, color: "#111" }}><Check size={13} strokeWidth={3} /></span>}</div>
              <p className="relative mt-3 text-[11px] leading-relaxed text-white/40">{universe.tagline}</p>
              <div className={`relative mt-6 grid gap-3 ${collapsed ? "grid-cols-2 md:grid-cols-4" : "grid-cols-2"}`}>
                {[{ label: "Month 18 MRR", value: `€${universe.revenue.toLocaleString()}`, icon: Wallet }, { label: "Active users", value: universe.users.toLocaleString(), icon: Users }, { label: "Runway", value: `${universe.runway} mo`, icon: TrendingUp }, { label: "Chaos", value: `${universe.chaos}%`, icon: Zap }].map((m) => <div key={m.label} className="rounded-xl border border-white/[0.065] bg-black/15 p-3"><m.icon size={12} style={{ color: universe.color }} /><div className="mt-3 text-lg font-medium tracking-[-0.04em]">{m.value}</div><div className="mt-1 font-mono text-[7px] uppercase tracking-[0.1em] text-white/30">{m.label}</div></div>)}
              </div>
              <div className="relative mt-5"><div className="mb-2 flex justify-between font-mono text-[8px] uppercase tracking-[0.1em] text-white/35"><span>Survival probability</span><span style={{ color: universe.color }}>{universe.probability}%</span></div><Meter value={universe.probability} color={universe.color} /></div>
              <p className="relative mt-5 text-xs leading-relaxed text-white/55">{universe.summary}</p>
              <div className="relative mt-5 space-y-0 border-t border-white/[0.07] pt-3">{universe.events.map((event) => <div key={event.month} className="grid grid-cols-[38px_10px_1fr] gap-2 py-2"><span className="font-mono text-[8px] text-white/25">{event.month}</span><span className="mt-1 flex justify-center">{event.kind === "good" ? <TrendingUp size={9} className="text-acid" /> : event.kind === "bad" ? <Skull size={9} className="text-coral" /> : <Minus size={9} className="text-white/30" />}</span><p className="text-[10px] leading-relaxed text-white/40">{event.text}</p></div>)}</div>
              {active && !collapsed && <div className="relative mt-4 flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.12em]" style={{ color: universe.color }}><Sparkles size={11} /> Selected for convergence</div>}
            </motion.button>;
          })}
        </AnimatePresence>
      </motion.div>

      <Reveal>
        <Panel className="flex flex-col items-start justify-between gap-4 border-white/15 p-5 sm:flex-row sm:items-center"><div><Eyebrow>Working strategy / {selected.name}</Eyebrow><p className="mt-2 text-sm text-white/60">Collapsing a fork updates {project.name}’s real next move. The other futures remain reopenable.</p></div><Button onClick={converge} style={{ backgroundColor: selected.color }}>{collapsed ? <Check size={13} /> : <GitFork size={13} />}{collapsed ? "Reality converged" : "Converge on this reality"}<ArrowRight size={13} /></Button></Panel>
      </Reveal>

      <Reveal>
        <div><div className="mb-4 flex items-end justify-between"><div><Eyebrow className="mb-2">The Clone Council</Eyebrow><h2 className="text-2xl font-medium tracking-[-0.04em]">Seven future yous. No veto power.</h2></div><span className="hidden max-w-xs text-right font-mono text-[8px] uppercase leading-relaxed tracking-[0.1em] text-white/25 sm:block">Scripted perspectives, not independent intelligences or prophecy</span></div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{council.map((clone, i) => { const vote = voteFor(selected, i); return <motion.div layout key={clone.name} className="panel p-4"><div className="flex items-center gap-3"><span className="flex h-8 w-8 items-center justify-center rounded-full border font-mono text-[9px]" style={{ borderColor: `${clone.color}44`, color: clone.color }}>{i + 1}</span><div><h3 className="text-xs font-medium">{clone.name}</h3><p className="mt-0.5 font-mono text-[7px] uppercase tracking-[0.1em] text-white/30">{clone.role}</p></div></div><div className="mt-4 font-mono text-[9px] tracking-[0.12em]" style={{ color: clone.color }}>{vote.vote} / {selected.name}</div><p className="mt-2 text-[11px] leading-relaxed text-white/45">“{vote.text}”</p></motion.div>; })}</div>
        </div>
      </Reveal>
    </div>
  );
}
