import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight, ArrowUp, Asterisk, BrainCircuit, Bug, Check, Command, Database,
  Download, GitFork, LayoutDashboard, Moon, Radar, Rocket, RotateCcw,
  Search, ShieldCheck, Skull, Sparkles, Telescope, Upload, type LucideIcon,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ChangeEvent } from "react";
import BuildReal from "./components/BuildReal";
import Cofounder from "./components/Cofounder";
import FeatureAtlas from "./components/FeatureAtlas";
import Graveyard from "./components/Graveyard";
import Hero from "./components/Hero";
import LaunchForge from "./components/LaunchForge";
import Lore from "./components/Lore";
import Multiverse from "./components/Multiverse";
import NightShift from "./components/NightShift";
import Overview from "./components/Overview";
import PatchBay from "./components/PatchBay";
import Signals from "./components/Signals";
import TimeTelescope from "./components/TimeTelescope";
import { Button, Modal, Toast } from "./components/UI";
import { createInitialState, createLaunchAssets, createUniverses } from "./data";
import type { MissionState, ModuleId } from "./types";

const STORAGE_KEY = "monolith-one-mission-v1";
const MODULE_KEY = "monolith-one-active-module";

function normalizeMission(saved: Partial<MissionState>): MissionState {
  const fresh = createInitialState();
  const projects = Array.isArray(saved.projects) && saved.projects.length ? saved.projects : fresh.projects;
  const selectedProjectId = projects.some((p) => p.id === saved.selectedProjectId) ? saved.selectedProjectId! : projects[0].id;
  const selectedProject = projects.find((p) => p.id === selectedProjectId) ?? projects[0];
  return {
    ...fresh, ...saved,
    projects,
    agents: Array.isArray(saved.agents) && saved.agents.length ? saved.agents : fresh.agents,
    selectedProjectId,
    messages: Array.isArray(saved.messages) ? saved.messages : fresh.messages,
    universes: Array.isArray(saved.universes) && saved.universes.length ? saved.universes : createUniverses(selectedProject),
    assets: Array.isArray(saved.assets) && saved.assets.length ? saved.assets : createLaunchAssets(selectedProject),
    signals: Array.isArray(saved.signals) && saved.signals.length ? saved.signals : fresh.signals,
    activities: Array.isArray(saved.activities) ? saved.activities : fresh.activities,
  };
}

function loadMission(): MissionState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? normalizeMission(JSON.parse(raw) as Partial<MissionState>) : createInitialState();
  } catch { return createInitialState(); }
}

const navItems: { id: ModuleId; label: string; sub: string; icon: LucideIcon; color: string }[] = [
  { id: "overview", label: "Mission control", sub: "Your entire civilization", icon: LayoutDashboard, color: "#d9ff63" },
  { id: "cofounder", label: "ORACLE-1", sub: "Co-founder with teeth", icon: BrainCircuit, color: "#d9ff63" },
  { id: "nightshift", label: "Night Shift", sub: "Six synthetic colleagues", icon: Moon, color: "#a78bfa" },
  { id: "multiverse", label: "Multiverse", sub: "Three adjacent futures", icon: GitFork, color: "#a78bfa" },
  { id: "graveyard", label: "Graveyard", sub: "Ideas that dream", icon: Skull, color: "#fb923c" },
  { id: "launch", label: "Launch Singularity", sub: "One truth, four artifacts", icon: Rocket, color: "#f472b6" },
  { id: "signals", label: "Signal Weather", sub: "Demand before demand", icon: Radar, color: "#facc15" },
  { id: "timetelescope", label: "Time Telescope", sub: "Twelve months of regret", icon: Telescope, color: "#a78bfa" },
  { id: "patchbay", label: "Patch Bay", sub: "Bugs and synthetic users", icon: Bug, color: "#67e8f9" },
];

export default function App() {
  const [state, setState] = useState<MissionState>(loadMission);
  const [activeModule, setActiveModule] = useState<ModuleId>(() => {
    try {
      const saved = localStorage.getItem(MODULE_KEY) as ModuleId | null;
      return saved && navItems.some((item) => item.id === saved) ? saved : "overview";
    } catch { return "overview"; }
  });
  const [toast, setToast] = useState<string | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [commandQuery, setCommandQuery] = useState("");
  const [resetOpen, setResetOpen] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"saving" | "saved" | "error">("saved");
  const importRef = useRef<HTMLInputElement>(null);
  const reduceMotion = useReducedMotion();

  const notify = useCallback((message: string) => setToast(message), []);
  const clearToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    setSaveStatus("saving");
    const timer = window.setTimeout(() => {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, lastSaved: Date.now() })); setSaveStatus("saved"); }
      catch { setSaveStatus("error"); }
    }, 160);
    return () => window.clearTimeout(timer);
  }, [state]);

  useEffect(() => {
    try { localStorage.setItem(MODULE_KEY, activeModule); } catch { /* navigation still works without persistence */ }
  }, [activeModule]);
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); setCommandOpen((open) => !open); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const navigate = useCallback((id: ModuleId) => {
    if (id === "atlas") { document.getElementById("vision-atlas")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); return; }
    setActiveModule(id);
    document.getElementById("console")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  }, [reduceMotion]);

  const onSelectProject = useCallback((id: string) => {
    setState((prev) => {
      if (prev.selectedProjectId === id) return prev;
      const project = prev.projects.find((p) => p.id === id);
      if (!project) return prev;
      return { ...prev, selectedProjectId: id, universes: createUniverses(project), assets: createLaunchAssets(project), selectedUniverseId: "bootstrap" };
    });
  }, []);

  const exportReality = () => {
    const payload = JSON.stringify({ product: "MONOLITH / ONE", version: 1, exportedAt: new Date().toISOString(), state }, null, 2);
    const url = URL.createObjectURL(new Blob([payload], { type: "application/json" }));
    const a = document.createElement("a"); a.href = url; a.download = `monolith-reality-${new Date().toISOString().slice(0, 10)}.json`; a.click(); URL.revokeObjectURL(url);
    notify("Full local reality exported: projects, chats, agents, universes, signals, and launch edits.");
  };

  const importReality = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const imported = parsed.state ?? parsed;
      if (!Array.isArray(imported.projects) || !imported.projects.length || !Array.isArray(imported.agents) || !imported.agents.length || !Array.isArray(imported.messages)) throw new Error("Invalid reality file");
      setState(normalizeMission({ ...imported, lastSaved: Date.now() }));
      notify("Reality restored from JSON. Every module now reads the imported state.");
    } catch { notify("That file is not a valid MONOLITH reality export. Nothing was changed."); }
    event.target.value = "";
  };

  const reset = () => {
    setState(createInitialState());
    try { localStorage.removeItem("monolith-patchbay-v1"); } catch { /* storage may be unavailable */ }
    setActiveModule("overview"); setResetOpen(false);
    notify("Fresh reality initialized. Previous Patch Bay fixtures were also restored.");
  };

  const renderModule = () => {
    switch (activeModule) {
      case "cofounder": return <Cofounder state={state} setState={setState} notify={notify} />;
      case "nightshift": return <NightShift state={state} setState={setState} notify={notify} />;
      case "multiverse": return <Multiverse state={state} setState={setState} notify={notify} />;
      case "graveyard": return <Graveyard state={state} setState={setState} notify={notify} onSelectProject={onSelectProject} />;
      case "launch": return <LaunchForge state={state} setState={setState} notify={notify} onSelectProject={onSelectProject} />;
      case "signals": return <Signals state={state} setState={setState} notify={notify} navigate={navigate} />;
      case "timetelescope": return <TimeTelescope state={state} setState={setState} notify={notify} />;
      case "patchbay": return <PatchBay state={state} setState={setState} notify={notify} />;
      default: return <Overview state={state} setState={setState} onSelectProject={onSelectProject} navigate={navigate} notify={notify} />;
    }
  };

  const currentNav = navItems.find((item) => item.id === activeModule) ?? navItems[0];
  const commandItems = navItems.filter((item) => `${item.label} ${item.sub}`.toLowerCase().includes(commandQuery.toLowerCase()));

  return (
    <main className="min-h-screen bg-ink text-bone">
      <Hero onEnter={() => navigate("overview")} />
      <Lore />

      <section id="console" className="relative border-t border-white/[0.08] bg-[#0a0c0a]">
        <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-white/[0.08] bg-[#0a0c0a]/90 px-4 backdrop-blur-xl sm:px-6">
          <button onClick={() => navigate("overview")} className="flex items-center gap-3"><span className="flex h-8 w-8 items-center justify-center border border-acid/30"><Asterisk size={17} className="text-acid" /></span><span className="hidden sm:block"><span className="block text-xs font-semibold">MONOLITH / ONE</span><span className="mt-0.5 block font-mono text-[7px] uppercase tracking-[0.14em] text-white/30">Solo civilization OS</span></span></button>
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-2 font-mono text-[8px] uppercase tracking-[0.12em] text-white/30 md:flex"><Database size={11} className={saveStatus === "error" ? "text-coral" : "text-acid/60"} />{saveStatus === "saving" ? "Sealing local reality…" : saveStatus === "error" ? "Storage unavailable" : "Saved on this device"}</div>
            <button onClick={() => setCommandOpen(true)} className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-2 text-white/35 transition hover:border-white/25 hover:text-white/70"><Search size={12} /><span className="hidden font-mono text-[8px] uppercase tracking-[0.1em] sm:inline">Jump to system</span><span className="hidden items-center gap-0.5 rounded border border-white/10 px-1.5 py-0.5 font-mono text-[7px] sm:flex"><Command size={7} />K</span></button>
            <button onClick={() => setResetOpen(true)} aria-label="Reset and backup menu" className="rounded-full border border-white/10 p-2.5 text-white/35 transition hover:border-white/25 hover:text-white"><RotateCcw size={13} /></button>
          </div>
        </header>

        <div className="mx-auto flex max-w-[1900px]">
          <aside className="sticky top-16 hidden h-[calc(100vh-64px)] w-60 shrink-0 flex-col border-r border-white/[0.07] p-3 lg:flex xl:w-64">
            <div className="mb-3 px-3 pb-3 pt-2 font-mono text-[8px] uppercase tracking-[0.16em] text-white/25">Systems / 09 online</div>
            <nav className="flex-1 space-y-1 overflow-y-auto" aria-label="Console systems">
              {navItems.map((item) => <button key={item.id} onClick={() => navigate(item.id)} className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${activeModule === item.id ? "bg-white/[0.065] text-white" : "text-white/40 hover:bg-white/[0.03] hover:text-white/75"}`}>
                {activeModule === item.id && <motion.span layoutId="active-nav" className="absolute bottom-2 left-0 top-2 w-[2px] rounded-full" style={{ backgroundColor: item.color }} />}
                <item.icon size={15} style={{ color: activeModule === item.id ? item.color : undefined }} /><span className="min-w-0 flex-1"><span className="block text-[11px] font-medium">{item.label}</span><span className="mt-0.5 block truncate font-mono text-[7px] uppercase tracking-[0.07em] text-white/25">{item.sub}</span></span>{item.id === "nightshift" && state.nightShiftRunning && <i className="h-1.5 w-1.5 animate-blink rounded-full bg-acid" />}
              </button>)}
            </nav>
            <div className="mt-3 space-y-1 border-t border-white/[0.07] pt-3"><button onClick={() => navigate("atlas")} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-white/40 transition hover:bg-white/[0.03] hover:text-white"><Sparkles size={14} /><span className="text-[11px]">18-invention atlas</span><ArrowRight size={11} className="ml-auto" /></button><button onClick={() => document.getElementById("build-real")?.scrollIntoView({ behavior: "smooth" })} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-white/40 transition hover:bg-white/[0.03] hover:text-white"><Check size={14} /><span className="text-[11px]">What to build for real</span><ArrowRight size={11} className="ml-auto" /></button></div>
            <div className="mt-3 rounded-xl border border-acid/10 bg-acid/[0.025] p-3"><div className="flex items-center gap-2 font-mono text-[7px] uppercase tracking-[0.12em] text-acid/50"><ShieldCheck size={11} /> Radically local</div><p className="mt-2 text-[9px] leading-relaxed text-white/30">No account. No backend. Your strange little civilization persists in localStorage.</p></div>
          </aside>

          <div className="min-w-0 flex-1">
            <div className="flex gap-2 overflow-x-auto border-b border-white/[0.07] p-3 lg:hidden">{navItems.map((item) => <button key={item.id} onClick={() => navigate(item.id)} className={`flex shrink-0 items-center gap-2 rounded-full border px-3 py-2 font-mono text-[8px] uppercase tracking-[0.08em] ${activeModule === item.id ? "border-acid/30 bg-acid/[0.06] text-acid" : "border-white/[0.08] text-white/35"}`}><item.icon size={11} />{item.label}</button>)}</div>
            <div className="p-4 sm:p-6 lg:p-7 xl:p-9">
              <div className="mb-5 flex items-center justify-between border-b border-white/[0.06] pb-3 font-mono text-[7px] uppercase tracking-[0.13em] text-white/20 lg:hidden"><span>{currentNav.sub}</span><span>System {String(navItems.findIndex((n) => n.id === activeModule) + 1).padStart(2, "0")}/09</span></div>
              <AnimatePresence mode="wait"><motion.div key={activeModule} initial={reduceMotion ? false : { opacity: 0, y: 16, clipPath: "inset(0 0 6% 0)" }} animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }} exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }} transition={{ duration: .32, ease: [0.16, 1, 0.3, 1] }}>{renderModule()}</motion.div></AnimatePresence>
              <footer className="mt-10 flex flex-col justify-between gap-3 border-t border-white/[0.07] pt-5 font-mono text-[8px] uppercase leading-relaxed tracking-[0.1em] text-white/20 sm:flex-row"><span>MONOLITH / ONE — Interactive product mythology</span><span>Simulated AI + local computation / zero network intelligence</span></footer>
            </div>
          </div>
        </div>
      </section>

      <FeatureAtlas navigate={navigate} />
      <BuildReal navigate={navigate} notify={notify} />

      <footer className="bg-[#090a09] px-5 py-10 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1600px] flex-col justify-between gap-8 md:flex-row md:items-end">
          <div><div className="flex items-center gap-3"><Asterisk size={25} className="text-acid" /><span className="text-xl font-medium tracking-[-0.04em]">MONOLITH / ONE</span></div><p className="mt-3 max-w-sm text-xs leading-relaxed text-white/35">An entire civilization. A headcount of one. Built as a vivid local-only mockup of a future worth selectively making real.</p></div>
          <div className="flex flex-wrap gap-x-6 gap-y-3 font-mono text-[8px] uppercase tracking-[0.12em] text-white/30"><button onClick={() => navigate("overview")} className="hover:text-acid">Mission control</button><button onClick={() => navigate("atlas")} className="hover:text-acid">18 inventions</button><button onClick={() => document.getElementById("build-real")?.scrollIntoView({ behavior: "smooth" })} className="hover:text-acid">Real build memo</button><button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-1 hover:text-acid">Back to orbit <ArrowUp size={11} /></button></div>
        </div>
        <div className="mx-auto mt-8 flex max-w-[1600px] justify-between border-t border-white/[0.07] pt-5 font-mono text-[7px] uppercase tracking-[0.12em] text-white/20"><span>Prototype year 2036 / actual year {new Date().getFullYear()}</span><span>No dreams were decoded in the making of this demo</span></div>
      </footer>

      <Modal open={commandOpen} onClose={() => { setCommandOpen(false); setCommandQuery(""); }} title="Jump across reality" kicker="Command palette / ⌘K or Ctrl K">
        <div className="mb-4 flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-4"><Search size={15} className="text-white/30" /><input autoFocus value={commandQuery} onChange={(e) => setCommandQuery(e.target.value)} placeholder="Search systems…" className="w-full bg-transparent py-3 text-sm focus:outline-none" /></div>
        <div className="grid gap-2 sm:grid-cols-2">{commandItems.map((item) => <button key={item.id} onClick={() => { setCommandOpen(false); setCommandQuery(""); navigate(item.id); }} className="group flex items-center gap-3 rounded-xl border border-white/[0.07] p-3 text-left transition hover:border-white/20 hover:bg-white/[0.035]"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.04]"><item.icon size={15} style={{ color: item.color }} /></span><span className="flex-1"><span className="block text-xs text-white/75">{item.label}</span><span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.08em] text-white/25">{item.sub}</span></span><ArrowRight size={12} className="text-white/20 transition-transform group-hover:translate-x-1" /></button>)}</div>
        <div className="mt-4 grid gap-2 border-t border-white/[0.07] pt-4 sm:grid-cols-2"><button onClick={() => { setCommandOpen(false); navigate("atlas"); }} className="rounded-xl border border-white/[0.07] p-3 text-left text-xs text-white/50 hover:text-white">18-invention vision atlas</button><button onClick={() => { setCommandOpen(false); document.getElementById("build-real")?.scrollIntoView({ behavior: "smooth" }); }} className="rounded-xl border border-white/[0.07] p-3 text-left text-xs text-white/50 hover:text-white">What to build for real</button></div>
      </Modal>

      <Modal open={resetOpen} onClose={() => setResetOpen(false)} title="Local reality controls" kicker="Backup, restore, or begin again">
        <p className="text-sm leading-relaxed text-white/45">Your mission state is stored only in this browser. Export before resetting or switching devices. Imports are validated before they replace anything.</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2"><button onClick={exportReality} className="rounded-2xl border border-white/10 p-5 text-left transition hover:border-acid/30 hover:bg-acid/[0.03]"><Download size={18} className="text-acid" /><h3 className="mt-4 text-sm text-white/75">Export full reality</h3><p className="mt-2 text-[11px] leading-relaxed text-white/35">Projects, decisions, agents, universes, launch edits, signals, and history as JSON.</p></button><button onClick={() => importRef.current?.click()} className="rounded-2xl border border-white/10 p-5 text-left transition hover:border-violet/30 hover:bg-violet/[0.03]"><Upload size={18} className="text-violet" /><h3 className="mt-4 text-sm text-white/75">Import reality</h3><p className="mt-2 text-[11px] leading-relaxed text-white/35">Restore a previous MONOLITH JSON export into every module.</p></button></div>
        <input ref={importRef} type="file" accept="application/json,.json" onChange={importReality} className="hidden" />
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-coral/15 bg-coral/[0.03] p-4 sm:flex-row sm:items-center"><div><div className="text-xs text-[#ffab8c]">Initialize a fresh universe</div><p className="mt-1 text-[10px] text-white/30">This permanently replaces the current local state.</p></div><Button variant="danger" onClick={reset}><RotateCcw size={12} /> Reset everything</Button></div>
      </Modal>

      <Toast message={toast} onDone={clearToast} />
    </main>
  );
}
