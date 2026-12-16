import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Asterisk, Brain, Check, Download, Flame, Scale, ShieldAlert, Sparkles } from "lucide-react";
import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";
import { getCofounderReply, timeNow, uid } from "../data";
import type { MissionState } from "../types";
import { Button, Eyebrow, Meter, Panel, Reveal } from "./UI";

export default function Cofounder({ state, setState, notify }: { state: MissionState; setState: Dispatch<SetStateAction<MissionState>>; notify: (s: string) => void }) {
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [candor, setCandor] = useState(87);
  const [committed, setCommitted] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const project = state.projects.find((p) => p.id === state.selectedProjectId) ?? state.projects[0];

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, [state.messages, typing]);
  useEffect(() => () => { if (timerRef.current) window.clearTimeout(timerRef.current); }, []);

  const send = (text = input) => {
    const clean = text.trim();
    if (!clean || typing) return;
    const founderMessage = { id: uid("msg"), sender: "founder" as const, text: clean, time: timeNow() };
    setState((prev) => ({ ...prev, messages: [...prev.messages, founderMessage] }));
    setInput(""); setTyping(true); setCommitted(false);
    timerRef.current = window.setTimeout(() => {
      const response = getCofounderReply(clean, project, state.focus);
      const prefix = candor > 75 ? "Bluntly: " : candor < 35 ? "Gently, but honestly: " : "";
      setState((prev) => ({
        ...prev,
        messages: [...prev.messages, { ...response, text: prefix + response.text, id: uid("msg"), time: timeNow() }],
        activities: [{ id: uid("act"), time: timeNow(), kind: "system" as const, text: `ORACLE-1 challenged a ${project.name} priority at ${candor}% candor` }, ...prev.activities].slice(0, 30),
      }));
      setTyping(false);
    }, 750 + Math.random() * 550);
  };

  const commitDecision = () => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => p.id === project.id ? { ...p, nextMove: `Protected decision: ${project.nextMove}` } : p),
      activities: [{ id: uid("act"), time: timeNow(), kind: "system" as const, text: `Founder and ORACLE-1 sealed a 7-day priority for ${project.name}` }, ...prev.activities].slice(0, 30),
    }));
    setCommitted(true);
    notify("Decision sealed for seven days. Future anxiety will need better evidence.");
  };

  const exportTranscript = () => {
    const body = [`MONOLITH / ONE — ORACLE-1 DECISION TRANSCRIPT`, `Project: ${project.name}`, `Exported: ${new Date().toLocaleString()}`, "", ...state.messages.map((m) => `[${m.time}] ${m.sender.toUpperCase()}\n${m.text}\n`)].join("\n");
    const url = URL.createObjectURL(new Blob([body], { type: "text/plain" }));
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = `${project.name.toLowerCase()}-oracle-transcript.txt`; anchor.click(); URL.revokeObjectURL(url);
    notify("Decision transcript exported as a plain-text file.");
  };

  const prompts = ["What should I deliberately not build?", "Argue against my current priority", "Should we raise the price?", "I feel stuck. Shrink the next move."];

  return (
    <div className="space-y-5">
      <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><Eyebrow className="mb-3">ORACLE-1 / Persistent dissent engine</Eyebrow><h1 className="text-3xl font-medium tracking-[-0.055em] sm:text-4xl">Co-founder <span className="text-white/30">with teeth.</span></h1><p className="mt-2 max-w-xl text-sm leading-relaxed text-white/45">Scripted strategic replies grounded in your live project state. No flattery module installed.</p></div>
        <Button variant="outline" onClick={exportTranscript}><Download size={13} /> Export transcript</Button>
      </Reveal>

      <div className="grid min-h-[690px] gap-5 xl:grid-cols-[1fr_320px]">
        <Reveal className="min-w-0">
          <Panel className="flex h-full min-h-[650px] flex-col overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-3"><span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-acid/25 bg-acid/[0.06]"><Asterisk size={18} className="text-acid" /><i className="absolute bottom-0 right-0 h-2 w-2 rounded-full bg-acid" /></span><div><div className="text-xs font-medium">ORACLE-1</div><div className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-white/35">Context: {project.name} / {project.codename}</div></div></div>
              <div className="hidden items-center gap-2 font-mono text-[8px] uppercase tracking-[0.12em] text-acid/60 sm:flex"><Flame size={11} /> Disagreement enabled</div>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-6">
              <AnimatePresence initial={false}>
                {state.messages.map((message) => (
                  <motion.div key={message.id} initial={{ opacity: 0, y: 12, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} className={message.sender === "founder" ? "ml-auto max-w-[82%]" : "max-w-[92%]"}>
                    {message.sender === "system" ? <div className="mx-auto flex max-w-lg items-center gap-3 py-2 text-center font-mono text-[8px] uppercase leading-relaxed tracking-[0.1em] text-white/25"><span className="h-px flex-1 bg-white/[0.07]" />{message.text}<span className="h-px flex-1 bg-white/[0.07]" /></div> :
                      <div className={message.sender === "founder" ? "text-right" : "flex gap-3"}>
                        {message.sender === "cofounder" && <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-acid/20 bg-acid/[0.05]"><Asterisk size={13} className="text-acid" /></span>}
                        <div>
                          <div className={`inline-block rounded-2xl px-4 py-3 text-left text-[13px] leading-relaxed ${message.sender === "founder" ? "rounded-br-sm bg-white/[0.09] text-white/85" : "rounded-tl-sm border border-white/[0.07] bg-white/[0.025] text-white/65"}`}>{message.text}</div>
                          <div className="mt-1.5 px-1 font-mono text-[8px] uppercase tracking-[0.1em] text-white/20">{message.time} {message.mood && `/ ${message.mood}`}</div>
                        </div>
                      </div>}
                  </motion.div>
                ))}
              </AnimatePresence>
              {typing && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3"><span className="flex h-7 w-7 items-center justify-center rounded-full border border-acid/20"><Asterisk size={13} className="animate-spin text-acid" /></span><div className="flex gap-1 rounded-2xl border border-white/[0.07] px-4 py-3">{[0,1,2].map((i) => <motion.i key={i} className="h-1 w-1 rounded-full bg-white/40" animate={{ opacity: [.2,1,.2], y: [0,-3,0] }} transition={{ repeat: Infinity, duration: 1, delay: i * .15 }} />)}</div><span className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/25">Finding the flaw…</span></motion.div>}
              <div ref={endRef} />
            </div>

            <div className="border-t border-white/[0.07] p-3 sm:p-4">
              <div className="mb-3 flex gap-2 overflow-x-auto pb-1">{prompts.map((prompt) => <button key={prompt} onClick={() => send(prompt)} disabled={typing} className="shrink-0 rounded-full border border-white/[0.08] px-3 py-1.5 text-[10px] text-white/40 transition hover:border-acid/25 hover:text-acid/80">{prompt}</button>)}</div>
              <div className="flex items-end gap-2 rounded-2xl border border-white/10 bg-black/20 p-2 focus-within:border-acid/30">
                <textarea aria-label="Message ORACLE-1" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} placeholder="Bring a priority, a doubt, or a terrible idea…" rows={2} className="max-h-28 min-h-[48px] flex-1 resize-none bg-transparent px-2 py-2 text-sm leading-relaxed text-white/85 placeholder:text-white/25 focus:outline-none" />
                <button onClick={() => send()} disabled={!input.trim() || typing} aria-label="Send message" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-acid text-[#11140c] transition hover:bg-[#e6ff9b] disabled:opacity-25"><ArrowUp size={17} /></button>
              </div>
              <div className="mt-2 flex justify-between font-mono text-[8px] uppercase tracking-[0.08em] text-white/20"><span>Enter to send / Shift + Enter for a new line</span><span>Local scripted simulation</span></div>
            </div>
          </Panel>
        </Reveal>

        <Reveal delay={.08} className="space-y-5">
          <Panel className="micro-grid relative overflow-hidden p-5 text-center">
            <div className="relative mx-auto mt-2 h-32 w-32">
              <div className="absolute inset-0 animate-orbit rounded-full border border-dashed border-acid/25" />
              <div className="absolute inset-3 animate-orbit-reverse rounded-full border border-white/10" />
              <div className="absolute inset-7 flex items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#69754a,#1d2416_45%,#0a0d08_75%)] shadow-[0_0_45px_rgba(217,255,99,.1)]"><Brain size={28} strokeWidth={1.2} className="text-acid/70" /></div>
              <span className="absolute left-1/2 top-[-3px] h-1.5 w-1.5 rounded-full bg-acid shadow-[0_0_10px_#d9ff63]" />
            </div>
            <h3 className="mt-4 text-lg font-medium tracking-[-0.04em]">Currently skeptical</h3>
            <p className="mt-1 text-[11px] leading-relaxed text-white/35">ORACLE has detected a 71% chance you are solving the interesting problem instead of the important one.</p>
            <div className="mt-5 space-y-3 text-left">
              {[ ["Conviction", 84, "#d9ff63"], ["Patience", 23, "#fb923c"], ["Context loaded", 96, "#a78bfa"] ].map(([label, value, color]) => <div key={label as string}><div className="mb-1.5 flex justify-between font-mono text-[8px] uppercase tracking-[0.1em] text-white/35"><span>{label}</span><span>{value}%</span></div><Meter value={value as number} color={color as string} /></div>)}
            </div>
          </Panel>

          <Panel className="p-5">
            <div className="flex items-center justify-between"><Eyebrow>Personality boundary</Eyebrow><Scale size={14} className="text-white/30" /></div>
            <div className="mt-5 flex items-end justify-between"><span className="text-sm text-white/65">Candor</span><span className="font-mono text-2xl text-acid">{candor}<small className="text-xs text-white/30">%</small></span></div>
            <input aria-label="Co-founder candor" type="range" min="10" max="100" value={candor} onChange={(e) => setCandor(Number(e.target.value))} className="mt-3 w-full" />
            <div className="mt-2 flex justify-between font-mono text-[8px] uppercase text-white/25"><span>Diplomatic</span><span>Why are you like this</span></div>
            <p className="mt-4 text-[10px] leading-relaxed text-white/35">Candor changes the reply framing. It never changes the underlying project evidence.</p>
          </Panel>

          <Panel className="border-acid/15 p-5">
            <Eyebrow>Decision under interrogation</Eyebrow>
            <p className="mt-4 text-sm leading-relaxed text-white/70">{project.nextMove}</p>
            <div className="mt-4 flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.1em] text-white/30"><ShieldAlert size={12} /> Reversible / 7-day lock available</div>
            <Button onClick={commitDecision} disabled={committed} className="mt-4 w-full">{committed ? <Check size={13} /> : <Sparkles size={13} />}{committed ? "Decision sealed" : "Commit for seven days"}</Button>
          </Panel>
        </Reveal>
      </div>
    </div>
  );
}
