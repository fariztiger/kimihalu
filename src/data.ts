import type {
  Activity,
  Agent,
  ChatMessage,
  Feature,
  LaunchAsset,
  MissionState,
  Project,
  Signal,
  Universe,
} from "./types";

export const uid = (prefix = "id") =>
  `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

export const timeNow = () =>
  new Intl.DateTimeFormat("en", { hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());

export const projects: Project[] = [
  {
    id: "lumen",
    name: "Lumen",
    codename: "PRJ–001",
    tagline: "Client work, without the client-work chaos.",
    category: "Client operations",
    status: "live",
    progress: 82,
    momentum: 91,
    revenue: 12480,
    users: 1842,
    lastTouch: "18 min ago",
    color: "#d9ff63",
    description: "A calm client portal that turns scattered feedback into decisions, approvals, and beautifully boring invoices.",
    stack: ["React", "Postgres", "Stripe"],
    nextMove: "Ship the approval digest to 12 design studios",
  },
  {
    id: "driftnote",
    name: "Driftnote",
    codename: "PRJ–014",
    tagline: "Notes that find you when they become useful.",
    category: "Ambient knowledge",
    status: "building",
    progress: 47,
    momentum: 68,
    revenue: 0,
    users: 126,
    lastTouch: "2 hr ago",
    color: "#a78bfa",
    description: "A local-first notebook that resurfaces fragments by place, weather, and the problem currently on your screen.",
    stack: ["Tauri", "SQLite", "Embeddings"],
    nextMove: "Test resurfacing with the 8-person night owl cohort",
  },
  {
    id: "mycelium",
    name: "Mycelium",
    codename: "PRJ–009",
    tagline: "Tiny automations that grow between your tools.",
    category: "Personal infrastructure",
    status: "dormant",
    progress: 63,
    momentum: 22,
    revenue: 820,
    users: 94,
    lastTouch: "41 days ago",
    color: "#67e8f9",
    description: "A private automation layer for moving small, meaningful pieces of context between the apps you already use.",
    stack: ["Deno", "CRDTs", "Webhooks"],
    nextMove: "Reconnect the Readwise → calendar bridge",
  },
  {
    id: "postscript",
    name: "Postscript",
    codename: "PRJ–004",
    tagline: "A letter to your future customers.",
    category: "Async audience",
    status: "graveyard",
    progress: 71,
    momentum: 8,
    revenue: 0,
    users: 38,
    lastTouch: "8 months ago",
    color: "#fb923c",
    description: "Scheduled, personal product letters delivered only when a reader's project reaches the right moment.",
    stack: ["Svelte", "Redis", "Postal"],
    nextMove: "Awaiting a viable resurrection signal",
    deathReason: "Built the sending machine before finding anyone who needed the letters.",
    buriedAt: "2025-06-18",
    resurrectionScore: 87,
    trendMatch: "Slow marketing + lifecycle email renaissance",
  },
  {
    id: "orbitally",
    name: "Orbitally",
    codename: "PRJ–011",
    tagline: "Your community, mapped as a living solar system.",
    category: "Community intelligence",
    status: "graveyard",
    progress: 38,
    momentum: 4,
    revenue: 340,
    users: 217,
    lastTouch: "1 year ago",
    color: "#f472b6",
    description: "A spatial community map revealing lonely members, dense clusters, and the people holding everything together.",
    stack: ["Three.js", "Neo4j", "Discord API"],
    nextMove: "Awaiting a viable resurrection signal",
    deathReason: "Beautiful demo, terrifying graph database bill, no repeatable distribution.",
    buriedAt: "2024-11-03",
    resurrectionScore: 74,
    trendMatch: "Community-led growth + local graph inference",
  },
  {
    id: "almanac",
    name: "Tiny Almanac",
    codename: "PRJ–002",
    tagline: "A field guide to your own strange little life.",
    category: "Personal analytics",
    status: "graveyard",
    progress: 89,
    momentum: 2,
    revenue: 1200,
    users: 512,
    lastTouch: "2 years ago",
    color: "#facc15",
    description: "An annual, printable report made from your photos, walks, books, music, and other evidence of being alive.",
    stack: ["Eleventy", "Swift", "Mapbox"],
    nextMove: "Awaiting a viable resurrection signal",
    deathReason: "Seasonal demand and a manual export flow made every December a small emergency.",
    buriedAt: "2023-12-29",
    resurrectionScore: 93,
    trendMatch: "Digital detox + analog keepsakes + year-in-review fatigue",
  },
];

export const agents: Agent[] = [
  {
    id: "mara", name: "Mara Voss", role: "Design director", glyph: "MV", color: "#f472b6",
    status: "working", energy: 82, specialty: "Taste, interfaces, ruthless simplification",
    currentTask: "Killing the third onboarding carousel", taskProgress: 72, completed: 148,
    quirk: "Keeps a private museum of deleted gradients.", projectId: "lumen",
  },
  {
    id: "patch", name: "Patch", role: "QA gremlin", glyph: "PT", color: "#d9ff63",
    status: "working", energy: 94, specialty: "Adversarial testing and cursed edge cases",
    currentTask: "Trying to pay €0.00 with an expired coupon", taskProgress: 41, completed: 1204,
    quirk: "Celebrates every crash with a tiny imaginary airhorn.", projectId: "lumen",
  },
  {
    id: "sable", name: "Sable Kim", role: "Growth editor", glyph: "SK", color: "#a78bfa",
    status: "working", energy: 67, specialty: "Positioning, launches, narrative distribution",
    currentTask: "Rewriting launch post without the word revolutionary", taskProgress: 88, completed: 93,
    quirk: "Refuses to use urgency unless the building is actually on fire.", projectId: "lumen",
  },
  {
    id: "moss", name: "Moss", role: "Support empath", glyph: "MO", color: "#67e8f9",
    status: "idle", energy: 76, specialty: "Customer replies and pattern recognition",
    currentTask: "Reading 14 tickets for hidden product requests", taskProgress: 25, completed: 612,
    quirk: "Apologizes to bugs before fixing them.", projectId: "driftnote",
  },
  {
    id: "rex", name: "Rex-9", role: "Systems engineer", glyph: "R9", color: "#fb923c",
    status: "sleeping", energy: 38, specialty: "Refactors, infrastructure, incident forensics",
    currentTask: "Dreaming in idempotent database migrations", taskProgress: 9, completed: 327,
    quirk: "Names every branch after an obscure deep-sea creature.", projectId: "mycelium",
  },
  {
    id: "io", name: "Io", role: "Research scout", glyph: "IO", color: "#facc15",
    status: "working", energy: 89, specialty: "Weak signals, user language, strange markets",
    currentTask: "Counting complaints about annual recap culture", taskProgress: 64, completed: 71,
    quirk: "Brings back three surprising facts and one unusable conspiracy.", projectId: "almanac",
  },
];

export const signals: Signal[] = [
  {
    id: "sig-1", title: "The year-in-review backlash is becoming a product category", source: "143 public conversations", strength: 93, delta: 28,
    category: "Culture", description: "People want evidence of their year, not another leaderboard. Searches for printed personal archives are rising alongside digital-detox groups.",
    matchedProject: "Tiny Almanac", age: "12 min",
  },
  {
    id: "sig-2", title: "Studios are rejecting per-seat client portal pricing", source: "38 buying threads", strength: 86, delta: 17,
    category: "Pricing", description: "Small studios increasingly ask for flat workspace pricing and guest-friendly approvals. Lumen's current packaging already fits.",
    matchedProject: "Lumen", age: "31 min",
  },
  {
    id: "sig-3", title: "Lifecycle email is getting quieter—and weirder", source: "22 operator essays", strength: 87, delta: 34,
    category: "Distribution", description: "Founders are replacing scheduled blasts with event-triggered personal letters. This is almost exactly Postscript's abandoned thesis.",
    matchedProject: "Postscript", age: "1 hr",
  },
  {
    id: "sig-4", title: "Local-first is escaping the developer bubble", source: "9 niche communities", strength: 71, delta: 11,
    category: "Technology", description: "Privacy language is appearing in journaling and therapy-adjacent products. The winning phrase is 'works on a train,' not 'CRDT'.",
    matchedProject: "Driftnote", age: "2 hr",
  },
  {
    id: "sig-5", title: "Community managers want to find the quietly isolated", source: "17 job posts + interviews", strength: 74, delta: 21,
    category: "Demand", description: "The repeated pain is not engagement volume but invisible loneliness. Orbitally could return as an intervention tool instead of a pretty map.",
    matchedProject: "Orbitally", age: "4 hr",
  },
  {
    id: "sig-6", title: "Nobody wants another all-in-one automation platform", source: "61 complaint threads", strength: 64, delta: -6,
    category: "Counter-signal", description: "Buyers describe automation tools as second jobs. Mycelium needs one miraculous bridge, not a bigger canvas.",
    matchedProject: "Mycelium", age: "6 hr",
  },
];

export const features: Feature[] = [
  {
    id: "cofounder", number: "01", name: "Co-founder with teeth", short: "An AI partner engineered to disagree with your favorite bad idea.", tag: "🟢 Buildable now", module: "cofounder", accent: "#d9ff63",
    lore: "ORACLE-1 has read every decision, rejected pitch, 2 a.m. note, and invoice. It has a persistent personality, a risk budget, and no incentive to flatter you. Ask for validation; receive a cross-examination.",
    buildNote: "Start with project context, a decision journal, structured prompts, and explicit disagreement modes.",
  },
  {
    id: "nightshift", number: "02", name: "The Night Shift", short: "Six synthetic colleagues ship while your biological body is offline.", tag: "🟡 Buildable with effort", module: "nightshift", accent: "#a78bfa",
    lore: "Designer, QA gremlin, growth editor, support empath, engineer, and research scout clock in at midnight. You wake to artifacts, disagreements, test evidence, and one carefully escalated decision—not a wall of generated sludge.",
    buildNote: "Agent workflows exist; trustworthy permissions, sandboxing, evaluation, and review queues are the hard part.",
  },
  {
    id: "multiverse", number: "03", name: "Parallel Universe Engine", short: "Watch three versions of your company make three different mistakes.", tag: "🟡 Buildable with effort", module: "multiverse", accent: "#67e8f9",
    lore: "The engine forks this exact Tuesday into a Bootstrap universe, a Moonshot universe, and a Tiny Cult universe. Every fork simulates 18 months of cash, users, morale, luck, and compounding consequences.",
    buildNote: "Scenario modeling and Monte Carlo simulation are possible; the predictions must be presented as assumptions, not prophecy.",
  },
  {
    id: "graveyard", number: "04", name: "Graveyard Necromancer", short: "Your dead side projects dream until the world finally catches up.", tag: "🟢 Buildable now", module: "graveyard", accent: "#fb923c",
    lore: "Every abandoned repo becomes a preserved organism with its thesis, mistakes, code, and customer language intact. When a new trend fits the old wound, the Necromancer knocks on the coffin.",
    buildNote: "A project archive plus scheduled trend matching, embeddings, and explicit human approval is very buildable.",
  },
  {
    id: "launch", number: "05", name: "Launch Singularity", short: "One sentence becomes a campaign, landing page, demo film, and 30-day echo.", tag: "🟡 Buildable with effort", module: "launch", accent: "#f472b6",
    lore: "The Forge understands the product's sharpest truth, then explodes it into a coordinated launch across every surface. The demo video includes the bugs you fixed and the customer sentence that made it matter.",
    buildNote: "Copy and page generation are here; reliable brand systems and edited video need orchestration and taste.",
  },
  {
    id: "signals", number: "06", name: "Weak-Signal Weather", short: "A Doppler radar for ideas before they become obvious and expensive.", tag: "🟢 Buildable now", module: "signals", accent: "#facc15",
    lore: "It listens for repeated complaints, odd job posts, pricing revolts, and vocabulary shifts across the public internet. Then it tells you which project owns the umbrella.",
    buildNote: "RSS, permitted APIs, search, clustering, and source-linked summaries make a useful honest v1.",
  },
  {
    id: "timetelescope", number: "07", name: "Time Telescope", short: "Replay any decision from the perspective of your future, poorer self.", tag: "🟡 Buildable with effort", module: "timetelescope", accent: "#a78bfa",
    lore: "Scrub through the next twelve months and watch attention, cash, codebase complexity, and regret bend around today's choice. Switch to retrospective mode to discover which tiny week changed everything.",
    buildNote: "Forecast visualizations and decision journaling are feasible; accurate regret remains stubbornly non-deterministic.",
  },
  {
    id: "patchbay", number: "08", name: "Self-Healing Patch Bay", short: "Bugs confess, reproduce themselves, and file their own obituary.", tag: "🟡 Buildable with effort", module: "patchbay", accent: "#d9ff63",
    lore: "A living topology of your codebase detects anomalies, constructs a minimal reproduction, proposes a patch, and asks Patch to attack it before a human ever sees the diff.",
    buildNote: "CI agents can already do narrow versions; unrestricted autonomous repair in production remains a terrible idea.",
  },
  {
    id: "reality-compiler", number: "09", name: "Reality Compiler", short: "Type an impossible sentence. Receive the smallest version that can survive reality.", tag: "🟡 Buildable with effort", module: "overview", accent: "#67e8f9",
    lore: "The compiler turns longing into constraints, tests, interfaces, and a seven-day release candidate. It automatically deletes 80% of your spec and leaves a receipt explaining why.",
    buildNote: "Planning agents and code generation can do this in bounded scopes with strong acceptance tests.",
  },
  {
    id: "memory", number: "10", name: "Total Recall Memory Palace", short: "Every customer phrase, commit, doubt, and decision—retrievable by meaning.", tag: "🟢 Buildable now", module: "overview", accent: "#f472b6",
    lore: "No more archaeology across chat, issues, bookmarks, and voice notes. The palace remembers why the weird button exists and which customer cried during the demo.",
    buildNote: "Local embeddings, connectors, citations, and a decision-first data model are enough for a valuable v1.",
  },
  {
    id: "synthetic-users", number: "11", name: "Synthetic User Petri Dish", short: "A thousand impatient imaginary customers attack your onboarding.", tag: "🟡 Buildable with effort", module: "patchbay", accent: "#fb923c",
    lore: "Each synthetic user has a device, a bad connection, a motivation, and a breaking point. They never replace real research; they simply make the obvious failures embarrass themselves early.",
    buildNote: "Browser agents and personas can generate useful test coverage, but must never be reported as genuine customer evidence.",
  },
  {
    id: "clone-council", number: "12", name: "The Clone Council", short: "Seven future versions of you vote on whether this idea deserves your only life.", tag: "🔴 Pure fantasy", module: "multiverse", accent: "#a78bfa",
    lore: "Your disciplined self, wealthy self, burned-out self, and four inconvenient alternatives convene in a candlelit simulation. The council is unanimous only when you should be worried.",
    buildNote: "Multiple prompts can imitate personas; they are not independent future selves and have no special access to truth.",
  },
  {
    id: "dream-capture", number: "13", name: "Dream Capture Loom", short: "Wake up with last night's subconscious product spec already prototyped.", tag: "🔴 Pure fantasy", module: "nightshift", accent: "#67e8f9",
    lore: "A bedside loom reads the residual static of REM sleep, separates insight from cheese-induced nonsense, and hands the Night Shift one luminous fragment to build.",
    buildNote: "No reliable consumer technology decodes arbitrary dream content. Voice-note capture on waking is the honest version.",
  },
  {
    id: "zero-click", number: "14", name: "Zero-Click Distribution Field", short: "Your product bends the internet until the right people simply arrive.", tag: "🔴 Pure fantasy", module: "launch", accent: "#d9ff63",
    lore: "No posts, funnels, cold emails, or personal-brand performance. The field detects intent at the edge of reality and gently rearranges discovery around your work.",
    buildNote: "Autonomous publishing is possible; magically manufacturing demand or bypassing platforms is not.",
  },
  {
    id: "revenue-weather", number: "15", name: "Revenue Weather Control", short: "Seed clouds over your pricing page and make it rain exactly €10k MRR.", tag: "🔴 Pure fantasy", module: "signals", accent: "#facc15",
    lore: "Atmospheric pricing models ionize demand, summon a high-pressure launch front, and keep churn on the leeward side of your mountain range.",
    buildNote: "Revenue forecasting and pricing experiments are real; controlling markets like weather is decorative meteorology.",
  },
  {
    id: "focus-bunker", number: "16", name: "Focus Bunker", short: "A software blast door between your best hour and the entire internet.", tag: "🟢 Buildable now", module: "overview", accent: "#fb923c",
    lore: "One intention enters. Everything else becomes a muffled rumble beyond the door. The bunker protects a single task, captures interruptions, and releases you before deep work becomes avoidance.",
    buildNote: "A local timer, site blocking integrations, interruption capture, and a single-task interface can ship this week.",
  },
  {
    id: "sovereign", number: "17", name: "Sovereign Company Seed", short: "A legal, financial, and operational company that unpacks itself on first sale.", tag: "🔴 Pure fantasy", module: "launch", accent: "#f472b6",
    lore: "Revenue triggers incorporation, tax reserves, contracts, insurance, compliance, and a tiny brass nameplate in the jurisdiction of your choice. The company grows its own adult supervision.",
    buildNote: "Workflow automation can assist, but law, liability, banking, and cross-border compliance require actual accountable professionals.",
  },
  {
    id: "afterlife", number: "18", name: "Product Afterlife Trust", short: "Your software stays alive, maintained, and kind after you stop tending it.", tag: "🟡 Buildable with effort", module: "graveyard", accent: "#d9ff63",
    lore: "A continuity protocol holds credentials, maintenance budgets, customer promises, and succession rules. Your tiny tools become inheritable public gardens instead of abandoned login screens.",
    buildNote: "Runbooks, escrow, backups, open-source handoff, and funded maintenance are real; perpetual autonomous stewardship is not solved.",
  },
];

export function createUniverses(project: Project, ambition = 50): Universe[] {
  const factor = Math.max(0.5, project.momentum / 60);
  const swing = (ambition - 50) / 50;
  const baseRevenue = Math.max(600, project.revenue || 1800);
  return [
    {
      id: "bootstrap", name: "Universe B–01", strategy: "Bootstrap the boring miracle",
      tagline: "Narrow promise. Fast cash. Suspiciously calm Tuesdays.", color: "#d9ff63",
      probability: Math.round(Math.min(91, 72 + factor * 8 - Math.max(0, swing) * 9)),
      revenue: Math.round(baseRevenue * (2.1 + factor * 0.55 - Math.max(0, swing) * 0.2)),
      users: Math.round(Math.max(120, project.users) * (2.4 + factor * 0.3)), runway: 24, chaos: Math.round(28 + Math.max(0, -swing) * 8),
      summary: `You cut ${project.name} to one paid workflow, invite 30 handpicked users, and let revenue buy back your attention.`,
      events: [
        { month: "M01", text: "Delete half the roadmap; publish a painfully specific promise.", kind: "good" },
        { month: "M03", text: "First five customers request the same unglamorous export.", kind: "neutral" },
        { month: "M07", text: "A competitor launches your old roadmap. Nobody notices.", kind: "good" },
        { month: "M12", text: "Profit funds a four-day week and one careful hire.", kind: "good" },
        { month: "M18", text: "Growth plateaus until a second customer segment appears.", kind: "bad" },
      ],
    },
    {
      id: "moonshot", name: "Universe M–∞", strategy: "Swing at the category-defining moonshot",
      tagline: "Huge surface area. Violent learning. No boring miracles.", color: "#a78bfa",
      probability: Math.round(Math.max(18, 43 + factor * 5 + swing * 12)),
      revenue: Math.round(baseRevenue * (3.4 + factor + Math.max(0, swing) * 2.4)),
      users: Math.round(Math.max(120, project.users) * (6.8 + factor * 1.7)), runway: Math.round(11 - Math.max(0, swing) * 3), chaos: Math.round(79 + Math.max(0, swing) * 12),
      summary: `You expand ${project.name} into a new category, raise the storytelling volume, and accept nine months of beautiful instability.`,
      events: [
        { month: "M01", text: "Publish a manifesto that makes your old landing page unrecognizable.", kind: "neutral" },
        { month: "M04", text: "Waitlist surges; activation collapses under ambiguous positioning.", kind: "bad" },
        { month: "M08", text: "One design partner reveals the actual platform hiding inside.", kind: "good" },
        { month: "M12", text: "Infrastructure bill becomes a character in every meeting.", kind: "bad" },
        { month: "M18", text: "Category press arrives just as retention finally turns the corner.", kind: "good" },
      ],
    },
    {
      id: "cult", name: "Universe C–100", strategy: "Build a tiny cult of exactly 100",
      tagline: "No scale theater. Intense trust. Weirdly high prices.", color: "#fb923c",
      probability: Math.round(Math.min(88, 66 + factor * 9 - Math.abs(swing) * 5)),
      revenue: Math.round(baseRevenue * (1.6 + factor * 0.5 + Math.max(0, -swing) * 0.4)),
      users: 100, runway: 30, chaos: 37,
      summary: `You turn ${project.name} into a high-touch ritual for 100 people, charge for access and outcomes, and document everything in public.`,
      events: [
        { month: "M01", text: "Handwrite invitations to the twenty people who already care.", kind: "good" },
        { month: "M02", text: "Members redesign the roadmap in a two-hour group call.", kind: "neutral" },
        { month: "M06", text: "The community answers support before you wake up.", kind: "good" },
        { month: "M10", text: "A member leaves; the loss feels disproportionately personal.", kind: "bad" },
        { month: "M18", text: "Ninety-two renew. The eight exit interviews become version two.", kind: "good" },
      ],
    },
  ];
}

export function createLaunchAssets(project: Project): LaunchAsset[] {
  const audience = project.category === "Client operations" ? "independent studios" : `people who need ${project.category.toLowerCase()}`;
  return [
    {
      id: uid("asset"), type: "positioning", title: "The sharp truth", status: "ready",
      content: `For ${audience} who are tired of managing the work around the work, ${project.name} is ${project.tagline.toLowerCase()} Unlike another all-in-one platform, it does one job completely: ${project.nextMove.toLowerCase()}.`,
    },
    {
      id: uid("asset"), type: "landing", title: "Landing page / v1", status: "ready",
      content: `${project.name}\n${project.tagline}\n\nSTOP MANAGING THE MANAGING.\n${project.description}\n\nOne workspace. One promise. No per-seat punishment.\n[Start with your next project] [Watch the 84-second demo]\n\n“I got my Friday afternoon back.” — Mina, independent designer`,
    },
    {
      id: uid("asset"), type: "campaign", title: "Seven-day launch sequence", status: "ready",
      content: `DAY 0 — Show the ugly before/after. No announcement adjectives.\nDAY 1 — Publish the customer sentence that started ${project.name}.\nDAY 2 — Release an interactive teardown of the core workflow.\nDAY 3 — Founder note: what we deliberately refused to build.\nDAY 4 — Invite 20 qualified people personally; no blast.\nDAY 5 — Live build session: ship the most requested small fix.\nDAY 6 — Publish real activation numbers and remaining doubts.\nDAY 7 — Close the founding cohort with a specific capacity limit.`,
    },
    {
      id: uid("asset"), type: "demo", title: "Demo film / 84 seconds", status: "ready",
      content: `00:00 Black screen. Real customer audio: “Why am I chasing this again?”\n00:06 Show the old messy workflow at actual speed.\n00:18 Hard cut to ${project.name}. One action, one visible outcome.\n00:34 Three details in macro; no feature montage.\n00:49 The old problem returns—and is resolved automatically.\n01:02 Founder to camera: the tradeoff and who this is not for.\n01:14 End on ${project.tagline} + one invitation. No logo explosion.`,
    },
  ];
}

export function getCofounderReply(input: string, project: Project, focus: number): Omit<ChatMessage, "id" | "time"> {
  const q = input.toLowerCase();
  let text: string;
  let mood: ChatMessage["mood"] = "challenging";
  if (/feature|build|roadmap|add/.test(q)) {
    text = `No. Not until we name the behavior it changes. ${project.name} is at ${project.progress}% and your next move is “${project.nextMove}.” A new feature is usually a beautifully disguised way to avoid that conversation. Give me one user, one painful moment, and one observable outcome—or I’m moving this to the compost.`;
  } else if (/price|pricing|charge|money|revenue/.test(q)) {
    text = `You are asking about price because it feels like a lever. It is also a question about courage. Current revenue is €${project.revenue.toLocaleString()} across ${project.users.toLocaleString()} users. Keep the current cohort untouched, test a 30% increase on new workspaces, and judge it on qualified conversion after 20 sales conversations—not vibes after 24 hours.`;
  } else if (/launch|market|grow|distribution|post/.test(q)) {
    text = `A launch is not a rescue boat. We have a sharper asset: “${project.tagline}” Put that in front of ten people already feeling the pain. My vote: publish the ugly before/after, invite twenty humans individually, and delay the cinematic logo animation indefinitely.`;
  } else if (/tired|burn|overwhelm|stuck|focus|motivat/.test(q)) {
    mood = "warm";
    text = `Then we reduce the size of reality. Your focus reserve is ${focus}%. Do not reorganize the company from this state. Pick the smallest visible piece of “${project.nextMove},” work for 25 minutes, and let the Night Shift prepare evidence—not more decisions—for tomorrow.`;
  } else if (/yes|agree|right|sure/.test(q)) {
    text = `Excellent. Agreement is cheap, so we’re putting it in the decision ledger. For the next seven days: ${project.nextMove}. I will challenge anything that does not make that outcome more likely. You are allowed to change your mind with evidence, not anxiety.`;
  } else if (/idea|think|should|priority|next|what/.test(q)) {
    text = `My unpopular priority: finish “${project.nextMove}” before touching another surface. ${project.momentum}% momentum says the project is alive; ${project.progress}% progress says it is not done. Those are different problems. I’ll take distribution follow-up if you protect one two-hour block for the core workflow.`;
  } else {
    text = `Here is my disagreement: you framed that as a ${project.name} question, but it may be an attention question. The active project has ${project.users.toLocaleString()} users and a clear next move—${project.nextMove}. Before we add complexity, tell me what evidence would make you change your mind.`;
  }
  const variants = [
    " I have logged the assumption so future-us cannot retroactively pretend it was obvious.",
    " If you want the comforting answer, ask a landing page. If you want a decision, pick the experiment.",
    " I am marking this as reversible, which means we move before certainty arrives.",
  ];
  return { sender: "cofounder", text: text + variants[Math.floor(Math.random() * variants.length)], mood };
}

const initialMessages: ChatMessage[] = [
  { id: "m1", sender: "system", time: "08:41", text: "ORACLE-1 connected to 6 projects, 214 decisions, and your current attention budget." },
  { id: "m2", sender: "founder", time: "08:42", text: "I think Lumen needs a mobile app before we launch the new pricing." },
  { id: "m3", sender: "cofounder", time: "08:42", mood: "challenging", text: "I disagree. You have three requests for approval digests and zero for a mobile app. The app is a six-week hiding place. Ship the digest, then ask the next ten buyers what nearly stopped them." },
];

const initialActivity: Activity[] = [
  { id: "a1", time: "08:47", text: "Patch reproduced the expired-coupon bug in 4m 12s", kind: "agent" },
  { id: "a2", time: "08:39", text: "Necromancer found a 93% resurrection match for Tiny Almanac", kind: "graveyard" },
  { id: "a3", time: "08:22", text: "Mara removed 3 screens from Lumen onboarding", kind: "agent" },
  { id: "a4", time: "08:06", text: "Weak-Signal Weather detected a pricing revolt in studio ops", kind: "signal" },
  { id: "a5", time: "07:54", text: "Sable saved “revolutionary” from your launch headline", kind: "launch" },
  { id: "a6", time: "07:30", text: "Reality snapshot sealed locally on this device", kind: "system" },
];

export function createInitialState(): MissionState {
  return {
    projects: projects.map((p) => ({ ...p, stack: [...p.stack] })),
    agents: agents.map((a) => ({ ...a })),
    messages: initialMessages.map((m) => ({ ...m })),
    universes: createUniverses(projects[0]),
    assets: createLaunchAssets(projects[0]),
    signals: signals.map((s) => ({ ...s })),
    activities: initialActivity.map((a) => ({ ...a })),
    selectedProjectId: "lumen",
    selectedUniverseId: "bootstrap",
    focus: 73,
    nightShiftRunning: false,
    nightShiftStartedAt: null,
    scans: 1,
    launches: 0,
    resurrected: 0,
    lastSaved: Date.now(),
  };
}

export const nightShiftTasks = [
  { agentId: "mara", projectId: "lumen", task: "Prototype a one-screen approval digest", artifact: "3 responsive frames + deletion rationale" },
  { agentId: "patch", projectId: "lumen", task: "Attack expired coupons and zero-value invoices", artifact: "12 reproductions, 2 confirmed defects" },
  { agentId: "sable", projectId: "lumen", task: "Turn customer language into a launch narrative", artifact: "1 narrative, 5 source-linked quotes" },
  { agentId: "moss", projectId: "driftnote", task: "Cluster support tickets by unspoken request", artifact: "4 request clusters, 14 ticket citations" },
  { agentId: "rex", projectId: "mycelium", task: "Repair the Readwise bridge in a sandbox", artifact: "1 tested patch, rollback included" },
  { agentId: "io", projectId: "almanac", task: "Investigate the analog yearbook signal", artifact: "9 sources + a resurrection brief" },
];
