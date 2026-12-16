import { ArrowDownRight, Asterisk, Infinity as InfinityIcon } from "lucide-react";
import { Reveal } from "./UI";

export default function Lore() {
  return (
    <section className="relative overflow-hidden border-t border-white/[0.07] bg-[#090a09]">
      <div className="overflow-hidden border-b border-white/[0.07] py-4">
        <div className="animate-ticker flex w-max whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.2em] text-white/30">
          {[0, 1].map((group) => <div key={group} className="flex items-center">{["One human", "Many minds", "Zero org charts", "Infinite shelf companies", "Local reality", "Maximum dissent", "Beautifully small", "Absurdly large"].map((text) => <span key={`${group}-${text}`} className="flex items-center"><span className="px-7">{text}</span><Asterisk size={11} className="text-acid/50" /></span>)}</div>)}
        </div>
      </div>
      <div className="tech-grid relative px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div className="absolute right-[-10%] top-[10%] h-[480px] w-[480px] rounded-full bg-violet/[0.045] blur-[100px]" />
        <div className="relative mx-auto max-w-[1600px]">
          <Reveal><div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-white/35"><span className="flex items-center gap-2"><ArrowDownRight size={13} className="text-acid" /> Origin myth / 2036</span><span>File 000 — The company after companies</span></div></Reveal>
          <Reveal delay={.06}><h2 className="mt-12 max-w-[1400px] text-[clamp(3.1rem,8.2vw,8.8rem)] font-medium leading-[.83] tracking-[-0.075em]">HEADCOUNT IS<br /><span className="text-outline">NO LONGER</span><br /><span className="text-acid">DESTINY.</span></h2></Reveal>
          <div className="mt-16 grid gap-10 border-t border-white/10 pt-10 lg:grid-cols-[.8fr_1fr_1fr] lg:gap-16">
            <Reveal><div className="flex h-full flex-col justify-between"><p className="max-w-xs text-xl font-medium leading-tight tracking-[-0.035em] text-white/80">You bring the judgment.<br /><span className="text-white/30">MONOLITH grows the rest.</span></p><div className="mt-10 flex items-center gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-full border border-acid/25"><InfinityIcon size={21} className="text-acid" /></span><span className="font-mono text-[8px] uppercase leading-relaxed tracking-[0.14em] text-white/30">Solo does not mean alone.<br />It means indivisible.</span></div></div></Reveal>
            <Reveal delay={.08}><div><span className="font-mono text-[9px] text-acid/60">I / THE MYTH</span><p className="mt-4 text-sm leading-[1.9] text-white/45">In 2036, the last org chart was preserved in a museum beside the fax machine and the open-plan office. Companies did not disappear. They became ecologies: one accountable human surrounded by temporary intelligences, preserved dead ideas, simulated futures, and software that remembered why it existed.</p></div></Reveal>
            <Reveal delay={.14}><div><span className="font-mono text-[9px] text-violet/70">II / THE PROMISE</span><p className="mt-4 text-sm leading-[1.9] text-white/45">MONOLITH / ONE is not an assistant waiting for instructions. It is a small civilization organized around your attention. It argues before you waste a month. It digs through your failures when the weather changes. It ships while you sleep—and leaves the irreversible decisions at your bedside.</p></div></Reveal>
          </div>
          <Reveal className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-4">
            {[{ value: "18", label: "Unreasonably ambitious inventions" }, { value: "10", label: "Playable systems in this prototype" }, { value: "03", label: "Parallel strategies per project" }, { value: "00", label: "Servers watching you" }].map((stat) => <div key={stat.label} className="bg-[#0b0d0a] p-5 sm:p-7"><div className="text-4xl font-medium tracking-[-0.06em] sm:text-5xl">{stat.value}</div><div className="mt-3 max-w-[180px] font-mono text-[8px] uppercase leading-relaxed tracking-[0.12em] text-white/30">{stat.label}</div></div>)}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
