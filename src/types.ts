export type Feasibility = "🟢 Buildable now" | "🟡 Buildable with effort" | "🔴 Pure fantasy";
export type ModuleId =
  | "overview"
  | "cofounder"
  | "nightshift"
  | "multiverse"
  | "graveyard"
  | "launch"
  | "signals"
  | "timetelescope"
  | "patchbay"
  | "atlas";

export type ProjectStatus = "live" | "building" | "dormant" | "graveyard";

export interface Project {
  id: string;
  name: string;
  codename: string;
  tagline: string;
  category: string;
  status: ProjectStatus;
  progress: number;
  momentum: number;
  revenue: number;
  users: number;
  lastTouch: string;
  color: string;
  description: string;
  stack: string[];
  nextMove: string;
  deathReason?: string;
  buriedAt?: string;
  resurrectionScore?: number;
  trendMatch?: string;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  glyph: string;
  color: string;
  status: "working" | "idle" | "sleeping";
  energy: number;
  specialty: string;
  currentTask: string;
  taskProgress: number;
  completed: number;
  quirk: string;
  projectId: string;
}

export interface ChatMessage {
  id: string;
  sender: "founder" | "cofounder" | "system";
  text: string;
  time: string;
  mood?: "challenging" | "warm" | "urgent";
}

export interface Universe {
  id: string;
  name: string;
  strategy: string;
  tagline: string;
  probability: number;
  revenue: number;
  users: number;
  runway: number;
  chaos: number;
  color: string;
  summary: string;
  events: { month: string; text: string; kind: "good" | "bad" | "neutral" }[];
}

export interface LaunchAsset {
  id: string;
  type: "positioning" | "landing" | "campaign" | "demo";
  title: string;
  content: string;
  status: "queued" | "forging" | "ready";
}

export interface Signal {
  id: string;
  title: string;
  source: string;
  strength: number;
  delta: number;
  category: string;
  description: string;
  matchedProject: string;
  age: string;
}

export interface Activity {
  id: string;
  time: string;
  text: string;
  kind: "agent" | "signal" | "launch" | "system" | "graveyard";
}

export interface Feature {
  id: string;
  number: string;
  name: string;
  short: string;
  lore: string;
  tag: Feasibility;
  module: ModuleId;
  buildNote: string;
  accent: string;
}

export interface MissionState {
  projects: Project[];
  agents: Agent[];
  messages: ChatMessage[];
  universes: Universe[];
  assets: LaunchAsset[];
  signals: Signal[];
  activities: Activity[];
  selectedProjectId: string;
  selectedUniverseId: string;
  focus: number;
  nightShiftRunning: boolean;
  nightShiftStartedAt: number | null;
  scans: number;
  launches: number;
  resurrected: number;
  lastSaved: number;
}
