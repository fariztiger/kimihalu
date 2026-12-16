import { useEffect, useRef } from "react";
import { ArrowDown, ArrowRight, Asterisk, Circle, Sparkles } from "lucide-react";

export default function Hero({ onEnter }: { onEnter: () => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const update = () => {
      frame = 0;
      const section = sectionRef.current;
      if (!section) return;
      const available = Math.max(1, section.offsetHeight - window.innerHeight);
      const p = reduce ? 0 : Math.min(1, Math.max(0, (window.scrollY - section.offsetTop) / available));
      if (headlineRef.current) {
        headlineRef.current.style.transform = `translate3d(0, ${p * -150}px, 0) scale(${1 - p * .08})`;
        headlineRef.current.style.opacity = `${1 - p * .92}`;
      }
      if (orbRef.current) {
        orbRef.current.style.transform = `translate3d(${p * -12}vw, ${p * 4}vh, 0) scale(${1 + p * 2.25}) rotate(${p * 22}deg)`;
        orbRef.current.style.opacity = `${1 - p * .55}`;
      }
      if (shadeRef.current) shadeRef.current.style.opacity = `${p * .82}`;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const goAtlas = () => document.getElementById("vision-atlas")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section ref={sectionRef} className="relative h-[138vh] min-h-[780px]" aria-label="Monolith One introduction">
      <div className="noise sticky top-0 h-screen min-h-[650px] overflow-hidden bg-[#090a09]">
        <div className="tech-grid absolute inset-0 opacity-70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_45%,rgba(167,139,250,.1),transparent_32%),radial-gradient(circle_at_14%_80%,rgba(217,255,99,.05),transparent_30%)]" />
        <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-acid/40 to-transparent" />

        <header className="relative z-40 flex h-20 items-center justify-between border-b border-white/[0.08] px-5 sm:px-8 lg:px-12">
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-3 text-left">
            <span className="relative flex h-8 w-8 items-center justify-center border border-acid/40">
              <Asterisk size={20} className="text-acid" />
              <span className="absolute -right-1 -top-1 h-2 w-2 bg-acid" />
            </span>
            <span>
              <span className="block text-[13px] font-semibold tracking-[-0.02em]">MONOLITH / ONE</span>
              <span className="block font-mono text-[8px] uppercase tracking-[0.18em] text-white/35">Solo civilization OS</span>
            </span>
          </button>
          <div className="hidden items-center gap-7 font-mono text-[9px] uppercase tracking-[0.16em] text-white/40 md:flex">
            <span>System year <b className="font-normal text-white/75">2036</b></span>
            <span className="flex items-center gap-2"><i className="h-1.5 w-1.5 animate-blink rounded-full bg-acid" /> Local reality online</span>
          </div>
          <button onClick={onEnter} className="group flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-white/70 transition hover:border-acid/40 hover:text-acid">
            Console <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
          </button>
        </header>

        <div className="relative z-10 mx-auto h-[calc(100%-80px)] max-w-[1800px] px-5 sm:px-8 lg:px-12">
          <div ref={orbRef} className="pointer-events-none absolute -right-[25vw] top-[5%] aspect-square w-[min(88vw,880px)] origin-center will-change-transform sm:-right-[12vw] lg:-right-[5vw] lg:top-[-2%] lg:w-[min(65vw,900px)]">
            <div className="absolute inset-[4%] animate-orbit rounded-full border border-white/[0.09]">
              <span className="absolute left-[12%] top-[12%] h-2 w-2 rounded-full bg-acid shadow-[0_0_20px_#d9ff63]" />
              <span className="absolute bottom-[18%] right-[6%] h-1.5 w-1.5 rounded-full bg-violet" />
              <span className="absolute left-1/2 top-[-5px] h-2.5 w-2.5 rounded-full border border-white/40 bg-[#090a09]" />
            </div>
            <div className="absolute inset-[13%] animate-orbit-reverse rounded-full border border-dashed border-violet/25">
              <span className="absolute left-[2%] top-[35%] h-3 w-3 rotate-45 border border-violet/70 bg-[#090a09]" />
            </div>
            <div className="absolute inset-[23%] rounded-full border border-white/[0.12]" />
            <div className="absolute inset-[28%] animate-breathe rounded-full bg-violet/10 blur-3xl" />
            <div className="absolute inset-[30%] overflow-hidden rounded-full border border-white/20 bg-[radial-gradient(circle_at_34%_28%,rgba(239,241,232,.3),transparent_7%),radial-gradient(circle_at_38%_34%,#5e537f_0%,#282438_26%,#111512_58%,#070907_76%)] shadow-[inset_-30px_-20px_70px_#000,0_0_100px_rgba(167,139,250,.13)]">
              <div className="micro-grid absolute inset-0 rounded-full opacity-40 [transform:rotate(-18deg)_scale(1.4)]" />
              <div className="absolute left-[-10%] top-[48%] h-[14%] w-[120%] rounded-[50%] border border-acid/20 bg-acid/[0.035] [transform:rotate(-18deg)]" />
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-transparent via-transparent to-black/75" />
            </div>
            <div className="absolute left-[49%] top-[49%] h-[2%] w-[2%] animate-blink rounded-full bg-acid shadow-[0_0_16px_#d9ff63]" />
            <div className="absolute left-[12%] top-[47%] font-mono text-[8px] uppercase tracking-[0.18em] text-white/30">ORACLE–1 / COGNITIVE CORE</div>
            <div className="absolute bottom-[15%] right-[16%] font-mono text-[8px] text-acid/60">SYNC 99.982%</div>
          </div>

          <div ref={headlineRef} className="relative z-20 flex h-full max-w-[1080px] flex-col justify-center pb-16 pt-8 will-change-transform sm:pb-12 lg:pt-0">
            <div className="reveal-mask mb-5 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.18em] text-acid/75 sm:mb-7 sm:text-[10px]">
              <Sparkles size={13} /> The operating system for a company of one
            </div>
            <h1 className="text-[clamp(3.7rem,9.4vw,9.8rem)] font-medium leading-[.79] tracking-[-0.075em]">
              <span className="reveal-mask delay-1 block">ONE HUMAN.</span>
              <span className="reveal-mask delay-2 text-outline block">INFINITE</span>
              <span className="reveal-mask delay-3 block text-acid">SHIPPING.</span>
            </h1>
            <div className="fade-up mt-7 flex max-w-3xl flex-col gap-6 [animation-delay:.55s] sm:mt-9 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-md text-sm leading-relaxed text-white/55 sm:text-base">
                An AI co-founder with teeth. A synthetic night shift. A graveyard that dreams. Three parallel companies running beside your own.
                <span className="mt-2 block text-white/85">An entire civilization. A headcount of one.</span>
              </p>
              <div className="flex shrink-0 flex-wrap gap-2">
                <button onClick={onEnter} className="group inline-flex items-center gap-3 rounded-full bg-acid px-5 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-[#10120d] transition hover:bg-[#e7ffa0] hover:shadow-[0_0_40px_rgba(217,255,99,.18)]">
                  Enter the future <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </button>
                <button onClick={goAtlas} className="rounded-full border border-white/15 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.1em] text-white/60 transition hover:border-white/35 hover:text-white">18 inventions</button>
              </div>
            </div>
          </div>

          <div className="absolute bottom-7 left-5 right-5 z-30 flex items-end justify-between sm:left-8 sm:right-8 lg:left-12 lg:right-12">
            <div className="hidden gap-8 font-mono text-[8px] uppercase tracking-[0.15em] text-white/30 sm:flex">
              <span><b className="mr-2 text-sm font-normal text-white/70">06</b> synthetic colleagues</span>
              <span><b className="mr-2 text-sm font-normal text-white/70">03</b> adjacent realities</span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-white/35">
              <Circle size={7} className="fill-acid text-acid" /> Scroll to collapse reality <ArrowDown size={12} className="animate-bounce" />
            </div>
          </div>
        </div>
        <div ref={shadeRef} className="pointer-events-none absolute inset-0 z-30 bg-[#090a09] opacity-0" />
        <div className="absolute bottom-0 left-0 right-0 z-40 h-[2px] bg-white/5"><div ref={progressRef} className="h-full origin-left bg-acid" /></div>
      </div>
    </section>
  );
}
