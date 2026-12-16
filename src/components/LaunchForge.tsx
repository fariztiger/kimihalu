import { AnimatePresence, motion } from "framer-motion";
import { Check, Clipboard, Code2, Download, Eye, FileText, Film, Megaphone, Pause, Play, RefreshCw, Rocket, Sparkles, Wand2 } from "lucide-react";
import { useEffect, useMemo, useState, type Dispatch, type SetStateAction } from "react";
import { createLaunchAssets, timeNow, uid } from "../data";
import type { LaunchAsset, MissionState } from "../types";
import { Button, Eyebrow, Panel, Reveal } from "./UI";

const assetMeta = {
  positioning: { label: "Sharp truth", icon: Sparkles, number: "01" },
  landing: { label: "Landing page", icon: Code2, number: "02" },
  campaign: { label: "7-day campaign", icon: Megaphone, number: "03" },
  demo: { label: "Demo film", icon: Film, number: "04" },
};

function DemoPlayer({ asset, projectName }: { asset: LaunchAsset; projectName: string }) {
  const [second, setSecond] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => { setSecond(0); setPlaying(false); }, [asset.id]);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setSecond((s) => {
      if (s >= 84) { setPlaying(false); return 84; }
      return s + 3;
    }), 350);
    return () => window.clearInterval(timer);
  }, [playing]);
  const scenes = [
    { at: 0, title: "The wound", text: "“Why am I chasing this again?”", color: "#fb7b53" },
    { at: 18, title: "The cut", text: `${projectName}. One action. One visible outcome.`, color: "#d9ff63" },
    { at: 34, title: "The evidence", text: "Three details. No feature montage.", color: "#67e8f9" },
    { at: 49, title: "The release", text: "The old problem returns. It resolves itself.", color: "#a78bfa" },
    { at: 62, title: "The tradeoff", text: "Who this is for. Who it is not for.", color: "#fb923c" },
    { at: 74, title: "The invitation", text: "One next step. No logo explosion.", color: "#eff1e8" },
  ];
  const scene = [...scenes].reverse().find((s) => second >= s.at) ?? scenes[0];
  return <div>
    <div className="micro-grid relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-[#080a08]">
      <AnimatePresence mode="wait"><motion.div key={scene.at} initial={{ opacity: 0, scale: 1.08, clipPath: "inset(0 50% 0 50%)" }} animate={{ opacity: 1, scale: 1, clipPath: "inset(0 0% 0 0%)" }} exit={{ opacity: 0, scale: .96 }} transition={{ duration: .5 }} className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center"><div className="absolute h-48 w-48 animate-breathe rounded-full opacity-10 blur-3xl" style={{ backgroundColor: scene.color }} /><span className="relative font-mono text-[8px] uppercase tracking-[0.2em]" style={{ color: scene.color }}>Scene / {scene.title}</span><p className="relative mt-5 max-w-lg text-xl font-medium leading-tight tracking-[-0.04em] sm:text-3xl">{scene.text}</p></motion.div></AnimatePresence>
      <div className="absolute left-3 top-3 rounded border border-white/10 bg-black/40 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.1em] text-white/40">Storyboard simulation / no rendered footage</div>
      <div className="absolute bottom-3 right-3 font-mono text-[9px] text-white/50">00:{second.toString().padStart(2, "0")} / 01:24</div>
    </div>
    <div className="mt-3 flex items-center gap-3"><button onClick={() => { if (second >= 84) setSecond(0); setPlaying((p) => !p); }} className="flex h-9 w-9 items-center justify-center rounded-full bg-acid text-[#111]">{playing ? <Pause size={13} /> : <Play size={13} />}</button><input aria-label="Demo storyboard playhead" type="range" min="0" max="84" value={second} onChange={(e) => { setSecond(Number(e.target.value)); setPlaying(false); }} className="flex-1" /><button onClick={() => { setSecond(0); setPlaying(false); }} className="font-mono text-[8px] uppercase tracking-[0.1em] text-white/35 hover:text-white">Reset</button></div>
    <div className="mt-3 grid grid-cols-6 gap-1">{scenes.map((s) => <button key={s.at} onClick={() => { setSecond(s.at); setPlaying(false); }} className={`h-1 rounded-full ${second >= s.at ? "bg-acid" : "bg-white/10"}`} aria-label={`Jump to ${s.title}`} />)}</div>
  </div>;
}

export default function LaunchForge({ state, setState, notify, onSelectProject }: { state: MissionState; setState: Dispatch<SetStateAction<MissionState>>; notify: (s: string) => void; onSelectProject: (id: string) => void }) {
  const [activeType, setActiveType] = useState<LaunchAsset["type"]>("landing");
  const [forging, setForging] = useState(false);
  const [stage, setStage] = useState(0);
  const [tone, setTone] = useState("Quiet confidence");
  const [preview, setPreview] = useState(true);
  const project = state.projects.find((p) => p.id === state.selectedProjectId) ?? state.projects[0];
  const activeProjects = state.projects.filter((p) => p.status !== "graveyard");
  const asset = state.assets.find((a) => a.type === activeType) ?? state.assets[0];

  const forge = () => {
    setForging(true); setStage(0);
    const stageTimer = window.setInterval(() => setStage((s) => Math.min(3, s + 1)), 360);
    window.setTimeout(() => {
      window.clearInterval(stageTimer);
      const generated = createLaunchAssets(project).map((a) => ({
        ...a,
        content: a.type === "campaign" ? `CAMPAIGN TONE: ${tone.toUpperCase()}\n${tone === "Beautifully weird" ? "Use one surreal product metaphor per day, then ground it in evidence.\n" : tone === "Respectfully aggressive" ? "Name the old enemy directly. Never punch down at customers or competitors.\n" : "Lead with proof. Remove superlatives. Let the product be the interesting part.\n"}\n${a.content}` : a.content,
      }));
      setState((prev) => ({ ...prev, assets: generated, launches: prev.launches + 1, activities: [{ id: uid("act"), time: timeNow(), kind: "launch" as const, text: `Launch Singularity forged four ${tone.toLowerCase()} artifacts for ${project.name}` }, ...prev.activities].slice(0, 30) }));
      setForging(false); notify(`Four coordinated ${project.name} launch artifacts forged. Edit anything before exporting.`);
    }, 1550);
  };

  const updateAsset = (content: string) => setState((prev) => ({ ...prev, assets: prev.assets.map((a) => a.id === asset.id ? { ...a, content } : a) }));

  const copy = async () => {
    try { await navigator.clipboard.writeText(asset.content); notify(`${assetMeta[activeType].label} copied to clipboard.`); }
    catch { notify("Clipboard access was blocked. Select the editable text and copy it manually."); }
  };

  const exportAll = () => {
    const markdown = `# ${project.name} — Launch Singularity\n\n${state.assets.map((a) => `## ${assetMeta[a.type].label}\n\n${a.content}`).join("\n\n---\n\n")}\n`;
    const url = URL.createObjectURL(new Blob([markdown], { type: "text/markdown" }));
    const a = document.createElement("a"); a.href = url; a.download = `${project.id}-launch-pack.md`; a.click(); URL.revokeObjectURL(url);
    notify("Complete launch pack exported as editable Markdown.");
  };

  const exportLanding = () => {
    const landing = state.assets.find((a) => a.type === "landing")?.content ?? "";
    const lines = landing.split("\n").filter(Boolean);
    const html = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${project.name}</title><style>body{margin:0;background:#0b0d0a;color:#eff1e8;font:16px system-ui;padding:8vw;line-height:1.6}main{max-width:760px;margin:auto}h1{font-size:clamp(48px,10vw,100px);line-height:.9;letter-spacing:-.07em;color:#d9ff63}p{white-space:pre-wrap;color:#b4b8ad}a{display:inline-block;background:#d9ff63;color:#111;padding:14px 24px;border-radius:99px;text-decoration:none;font-weight:700}</style><main><h1>${project.name}</h1>${lines.slice(1).map((line) => `<p>${line.replace(/&/g,"&amp;").replace(/</g,"&lt;")}</p>`).join("")}<a href="mailto:founder@example.com?subject=${encodeURIComponent(project.name)}">Start a conversation</a></main></html>`;
    const url = URL.createObjectURL(new Blob([html], { type: "text/html" }));
    const a = document.createElement("a"); a.href = url; a.download = `${project.id}-landing.html`; a.click(); URL.revokeObjectURL(url);
    notify("Standalone landing page exported as HTML with your latest edits.");
  };

  const landingLines = useMemo(() => (state.assets.find((a) => a.type === "landing")?.content ?? "").split("\n").filter(Boolean), [state.assets]);

  return (
    <div className="space-y-5">
      <Reveal className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div><Eyebrow className="mb-3">Generative campaign atelier / editable artifacts</Eyebrow><h1 className="text-3xl font-medium tracking-[-0.055em] sm:text-4xl">Launch Singularity<span className="text-[#f472b6]">.</span></h1><p className="mt-2 max-w-xl text-sm leading-relaxed text-white/45">One sharp truth, exploded into four coordinated surfaces. Generated locally, editable everywhere, exportable for real.</p></div>
        <div className="flex flex-wrap gap-2"><select aria-label="Launch project" value={project.id} onChange={(e) => onSelectProject(e.target.value)} className="rounded-full border border-white/10 bg-[#111310] px-4 py-2 font-mono text-[9px] uppercase tracking-[0.08em] text-white/55">{activeProjects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select><select aria-label="Campaign tone" value={tone} onChange={(e) => setTone(e.target.value)} className="rounded-full border border-white/10 bg-[#111310] px-4 py-2 font-mono text-[9px] text-white/55">{["Quiet confidence", "Beautifully weird", "Respectfully aggressive"].map((t) => <option key={t}>{t}</option>)}</select><Button onClick={forge} disabled={forging}><Wand2 size={13} />{forging ? "Forging…" : "Forge launch"}</Button></div>
      </Reveal>

      <Reveal>
        <Panel className="relative overflow-hidden p-5">
          <div className="flex items-center gap-4"><div className="relative h-12 w-12 shrink-0"><div className={`absolute inset-0 rounded-full border border-dashed border-[#f472b6]/40 ${forging ? "animate-spin" : "animate-orbit"}`} /><Rocket size={18} className="absolute inset-0 m-auto text-[#f472b6]" /></div><div className="flex-1"><div className="flex justify-between font-mono text-[8px] uppercase tracking-[0.12em] text-white/35"><span>{forging ? ["Extracting the sharp truth", "Deleting launch adjectives", "Coordinating every surface", "Preparing editable artifacts"][stage] : `Launch pack ${String(state.launches + 1).padStart(2, "0")} / ready to edit`}</span><span>{forging ? `${(stage + 1) * 25}%` : "100%"}</span></div><div className="mt-3 h-1 overflow-hidden rounded-full bg-white/[0.07]"><motion.div className="h-full bg-gradient-to-r from-[#f472b6] to-acid" animate={{ width: forging ? `${(stage + 1) * 25}%` : "100%" }} /></div></div></div>
        </Panel>
      </Reveal>

      <div className="grid gap-5 xl:grid-cols-[260px_1fr]">
        <Reveal className="space-y-3">
          {(Object.keys(assetMeta) as LaunchAsset["type"][]).map((type) => { const meta = assetMeta[type]; const a = state.assets.find((item) => item.type === type); return <button key={type} onClick={() => setActiveType(type)} className={`panel panel-hover flex w-full items-center gap-3 p-4 text-left ${activeType === type ? "border-[#f472b6]/30 bg-[#f472b6]/[0.035]" : ""}`}><span className="font-mono text-[9px] text-white/20">{meta.number}</span><span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08]"><meta.icon size={15} className={activeType === type ? "text-[#f472b6]" : "text-white/35"} /></span><span className="flex-1"><span className="block text-xs text-white/75">{meta.label}</span><span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.1em] text-white/25">{a?.content.length ?? 0} characters</span></span>{activeType === type && <Check size={13} className="text-[#f472b6]" />}</button>; })}
          <Panel className="p-4"><Eyebrow>Export reality</Eyebrow><p className="mt-3 text-[10px] leading-relaxed text-white/35">Your edits live in localStorage. Exports contain the current content—not a canned demo.</p><Button variant="outline" onClick={exportAll} className="mt-4 w-full"><Download size={12} /> Full pack / .md</Button>{activeType === "landing" && <Button variant="outline" onClick={exportLanding} className="mt-2 w-full"><Code2 size={12} /> Page / .html</Button>}</Panel>
        </Reveal>

        <Reveal delay={.08}>
          <Panel className="overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] p-4"><div><Eyebrow>{assetMeta[activeType].number} / {assetMeta[activeType].label}</Eyebrow><h2 className="mt-2 text-lg font-medium tracking-[-0.03em]">{asset?.title}</h2></div><div className="flex gap-2">{activeType === "landing" && <Button variant="ghost" onClick={() => setPreview((p) => !p)}>{preview ? <FileText size={12} /> : <Eye size={12} />}{preview ? "Edit source" : "Preview"}</Button>}<Button variant="outline" onClick={copy}><Clipboard size={12} /> Copy</Button></div></div>
            <div className="p-4 sm:p-5">
              {activeType === "demo" ? <div className="grid gap-5 lg:grid-cols-[1.2fr_.8fr]"><DemoPlayer asset={asset} projectName={project.name} /><div><label className="mb-2 block font-mono text-[8px] uppercase tracking-[0.12em] text-white/35">Editable shot list</label><textarea value={asset.content} onChange={(e) => updateAsset(e.target.value)} className="min-h-[330px] w-full resize-none rounded-xl border border-white/10 bg-black/20 p-4 font-mono text-[10px] leading-relaxed text-white/55" /></div></div> :
                activeType === "landing" && preview ? <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0b0d0a]"><div className="flex items-center gap-1.5 border-b border-white/[0.07] bg-white/[0.03] px-3 py-2"><i className="h-1.5 w-1.5 rounded-full bg-coral/70" /><i className="h-1.5 w-1.5 rounded-full bg-yellow-300/60" /><i className="h-1.5 w-1.5 rounded-full bg-acid/60" /><span className="ml-3 font-mono text-[7px] text-white/25">{project.id}.one / live local preview</span></div><div className="tech-grid relative min-h-[460px] p-7 sm:p-10"><div className="absolute right-0 top-0 h-52 w-52 rounded-full bg-acid/[0.05] blur-3xl" /><div className="relative max-w-xl"><div className="font-mono text-[8px] uppercase tracking-[0.16em] text-acid/70">{landingLines[0]}</div><h3 className="mt-5 text-4xl font-medium leading-[.95] tracking-[-0.065em] sm:text-6xl">{landingLines[1]}</h3><div className="mt-6 whitespace-pre-wrap text-xs leading-relaxed text-white/50">{landingLines.slice(2, -1).join("\n\n")}</div><div className="mt-7 flex flex-wrap gap-2"><span className="rounded-full bg-acid px-4 py-2.5 font-mono text-[9px] font-medium uppercase tracking-[0.08em] text-[#111]">Start with your next project</span><span className="rounded-full border border-white/15 px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.08em] text-white/50">Watch 84-second demo</span></div><p className="mt-10 border-t border-white/10 pt-5 text-xs italic text-white/35">{landingLines.at(-1)}</p></div></div></div> :
                  <textarea aria-label={`Edit ${assetMeta[activeType].label}`} value={asset?.content ?? ""} onChange={(e) => updateAsset(e.target.value)} className="min-h-[500px] w-full resize-none rounded-xl border border-white/10 bg-black/20 p-5 font-mono text-[11px] leading-[1.9] text-white/65" />}
            </div>
          </Panel>
        </Reveal>
      </div>
      <div className="flex items-center gap-2 font-mono text-[8px] uppercase leading-relaxed tracking-[0.1em] text-white/25"><RefreshCw size={11} /> Regenerating replaces all four artifacts. Manual edits are preserved until you forge again.</div>
    </div>
  );
}
