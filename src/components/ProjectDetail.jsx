import { useState } from "react";
import {
  Github, ArrowUpRight, ArrowLeft, ArrowRight, Globe, Monitor, Smartphone,
  UserRound, CalendarDays, Activity, Sparkles,
} from "lucide-react";
import { DATA } from "../data/content";
import Chips from "./Chips";
import { HEADING } from "./Section";

const SEC_H = `${HEADING} mb-3.5`;
const COVER = "rounded-3xl shadow-[inset_5px_6px_14px_rgba(20,14,3,.5)] flex items-center justify-center text-white/90";
const META_ICON = { role: UserRound, timeline: CalendarDays, status: Activity };

const tint = (hex, a) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
};

const placed = (ms, extra) => ({ className: `clay-place ${extra}`, style: { animationDelay: `${ms}ms` } });

const SecBar = ({ mood }) => (
  <span className="block w-9 h-[5px] rounded-full mt-2" style={{ background: tint(mood, 0.75) }} aria-hidden="true" />
);

function HeroCover({ grad, Icon }) {
  const [startled, setStartled] = useState(false);
  return (
    <div
      className={`relative overflow-hidden h-[clamp(180px,32vw,240px)] ${COVER}`}
      style={{ background: grad }}
      data-dent="dark"
      onPointerDown={() => setStartled(true)}
    >
      <span className="absolute inset-0 bg-white hero-breathe pointer-events-none" aria-hidden="true" />
      <span
        className={`hero-bob${startled ? " hero-startle" : ""}`}
        onAnimationEnd={(e) => {
          if (e.animationName === "hero-startle") setStartled(false);
        }}
      >
        <Icon size={54} />
      </span>
    </div>
  );
}

export default function ProjectDetail({ project, onBack, onOpen }) {
  const p = project;
  const idx = DATA.projects.findIndex((x) => x.id === p.id);
  const next = DATA.projects[(idx + 1) % DATA.projects.length];

  return (
    <div>
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{ background: `radial-gradient(1100px 700px at 50% -10%, ${tint(p.mood, 0.16)}, transparent 70%)` }}
        />
        <div className="absolute w-[460px] h-[460px] rounded-full blur-3xl blob-drift-1" style={{ background: tint(p.mood, 0.14), top: "6%", right: "-130px" }} />
        <div className="absolute w-[380px] h-[380px] rounded-full blur-3xl blob-drift-2" style={{ background: tint("#D6A143", 0.11), top: "42%", left: "-150px" }} />
        <div className="absolute w-[300px] h-[300px] rounded-full blur-3xl blob-drift-3" style={{ background: tint(p.mood, 0.11), bottom: "4%", right: "10%" }} />
      </div>

      <button
        {...placed(0, "inline-flex items-center gap-[9px] px-4 py-[9px] rounded-full text-[13.5px] cursor-pointer squish text-ink bg-[linear-gradient(160deg,#F8F3EA,#EDE6D6)] shadow-[3px_4px_8px_rgba(150,128,90,.32),inset_0_1px_1px_rgba(255,255,255,.85)] mb-[18px]")}
        onClick={onBack}
      >
        <ArrowLeft size={16} />Back to work
      </button>

      <div {...placed(70, "relative mb-[18px]")}>
        <div
          className="absolute -inset-4 rounded-[44px] blur-2xl pointer-events-none"
          style={{ background: tint(p.mood, 0.35) }}
          aria-hidden="true"
        />
        <div className="clay rounded-[36px] p-4 relative">
          <HeroCover grad={p.grad} Icon={p.icon} />
          <div className="pt-[22px] px-4 pb-2">
            <span className="text-[11px] tracking-[.14em] uppercase text-faint">{p.category}</span>
            <h1 className="font-display text-[clamp(30px,5vw,40px)] font-medium tracking-[-.015em] my-2">{p.title}</h1>
            <p className="text-[15px] text-soft">{p.tagline}</p>
            <Chips items={p.tags} className="mt-4" pop popDelay={500} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-[22px]">
        {p.meta.map((m, i) => {
          const MIcon = META_ICON[m.k.toLowerCase()] ?? Sparkles;
          const live = m.k.toLowerCase() === "status" && /live/i.test(m.v);
          return (
            <div {...placed(160 + i * 55, "clay rounded-3xl px-5 py-[18px]")} key={m.k}>
              <div className="flex items-center gap-1.5 text-[11px] tracking-[.1em] uppercase text-faint">
                <MIcon size={13} style={{ color: p.mood }} />{m.k}
              </div>
              <div className="font-display text-[17px] font-medium mt-1 flex items-center gap-2">
                {m.v}
                {live && (
                  <span className="relative flex w-2 h-2" aria-hidden="true">
                    <span className="absolute inset-0 rounded-full bg-gold animate-ping motion-reduce:animate-none" />
                    <span className="relative w-2 h-2 rounded-full bg-gold" />
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <h2 {...placed(330, SEC_H)}>Over<span className="text-gold-deep">view</span><SecBar mood={p.mood} /></h2>
      <div {...placed(380, "clay rounded-[30px] px-7 py-6 mb-[22px]")}>
        {p.overview.map((t, i) => (
          <p className={"text-sm leading-[1.7] " + (i === 0 ? "text-[#544E44]" : "text-soft mt-3")} key={i}>{t}</p>
        ))}
      </div>

      <h2 {...placed(440, SEC_H)}>Screen<span className="text-gold-deep">shots</span><SecBar mood={p.mood} /></h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-[22px]">
        <div {...placed(490, "clay rounded-[36px] p-4")}>
          <div className={`h-[150px] ${COVER}`} style={{ background: p.grad }} data-dent="dark"><Monitor size={30} /></div>
        </div>
        <div {...placed(540, "clay rounded-[36px] p-4 sm:col-span-2")}>
          <div
            className={`h-[150px] ${COVER}`}
            style={{ background: `linear-gradient(140deg, ${tint(p.mood, 0.85)}, ${p.mood})` }}
            data-dent="dark"
          >
            <Smartphone size={30} />
          </div>
        </div>
      </div>

      <h2 {...placed(600, SEC_H)}>Key <span className="text-gold-deep">features</span><SecBar mood={p.mood} /></h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-[22px]">
        {p.features.map((f, i) => {
          const FI = f.icon;
          return (
            <div {...placed(650 + i * 50, "feature-card clay lift rounded-3xl px-5 py-[18px]")} key={i}>
              <span className="feature-icon w-11 h-11 rounded-[14px] flex items-center justify-center text-gold-deep mb-3 bg-[linear-gradient(160deg,#FBF7F0,#ECE4D4)] shadow-[3px_4px_7px_rgba(150,128,90,.3),inset_2px_2px_3px_rgba(255,255,255,.9)]">
                <FI size={20} />
              </span>
              <h4 className="font-display text-base font-medium mb-[5px]">{f.title}</h4>
              <p className="text-[12.5px] text-soft leading-[1.55]">{f.desc}</p>
            </div>
          );
        })}
      </div>

      <h2 {...placed(810, SEC_H)}>Built <span className="text-gold-deep">with</span><SecBar mood={p.mood} /></h2>
      <div {...placed(860, "clay rounded-[30px] px-7 py-6 mb-[22px]")}>
        <Chips items={p.tags} pop popDelay={1200} />
      </div>

      {(p.links?.live || p.links?.github) && (
        <div {...placed(920, "flex gap-3.5 flex-wrap mb-[22px]")}>
          {p.links?.live && (
            <a
              href={p.links.live}
              target="_blank"
              rel="noreferrer"
              className="flex-1 min-w-40 rounded-[20px] px-5 py-4 flex items-center gap-3 text-sm cursor-pointer squish bg-[linear-gradient(150deg,#EACF87,#D6A143)] text-[#5A4210] shadow-[4px_6px_12px_rgba(214,161,67,.4),inset_0_1px_1px_rgba(255,255,255,.5)] transition-transform duration-[340ms] ease-[cubic-bezier(.2,.7,.3,1)] hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <Globe size={18} />Live site<ArrowUpRight size={16} className="ml-auto" />
            </a>
          )}
          {p.links?.github && (
            <a
              href={p.links.github}
              target="_blank"
              rel="noreferrer"
              className="clay lift squish flex-1 min-w-40 rounded-[20px] px-5 py-4 flex items-center gap-3 text-sm cursor-pointer"
            >
              <Github size={18} />GitHub<ArrowUpRight size={16} className="ml-auto" />
            </a>
          )}
        </div>
      )}

      <button
        {...placed(980, "clay lift squish rounded-[32px] p-4 flex gap-[18px] items-center cursor-pointer text-left w-full mb-5")}
        onClick={() => onOpen(next.id)}
      >
        <div className="flex-1 min-w-0">
          <div className="font-display text-xs tracking-[.1em] text-gold-deep">Next project</div>
          <h3 className="font-display text-[21px] font-medium mt-0.5 mb-1.5">{next.title}</h3>
        </div>
        <span className="hidden sm:flex w-10 h-10 rounded-full flex-none items-center justify-center text-ink clay-knob">
          <ArrowRight size={18} />
        </span>
      </button>
    </div>
  );
}
