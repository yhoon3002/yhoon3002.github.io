import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Github, ArrowUpRight, ArrowLeft, ArrowRight, Globe, Monitor, Smartphone,
  UserRound, CalendarDays, Activity, Sparkles, Maximize2, X, ChevronLeft, ChevronRight, ChevronDown, Play, Image as ImageIcon,
} from "lucide-react";
import { DATA } from "../data/content";
import Chips from "./Chips";
import { INSIGHTS } from "../data/insights";
import { PartCard, CodeCard, DecisionCard, RetroCard } from "./Insights";
import { HEADING } from "./Section";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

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

function IconCover({ grad, Icon }) {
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

/* 움직이는 화면(GIF)인지 정지 사진인지 알려 주는 작은 표시 */
function MediaTag({ anim, small = false, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-display tracking-[.06em] leading-none whitespace-nowrap ${
        anim ? "bg-[#2B2620]/85 text-[#F6E7C1]" : "bg-[#F6F1E5]/90 text-[#6B6457]"
      } ${small ? "text-[10px] px-2 py-1" : "text-[11px] px-2.5 py-[5px]"} ${className}`}
    >
      {anim ? <Play size={small ? 9 : 10} fill="currentColor" strokeWidth={0} /> : <ImageIcon size={small ? 10 : 11} />}
      {anim ? "GIF" : "사진"}
    </span>
  );
}

function Reel({ grad, shots, onZoom }) {
  const reduced = usePrefersReducedMotion();
  const count = shots.length;
  const [step, setStep] = useState(0);
  const [seen, setSeen] = useState(0);
  const i = step % count;
  const viewRef = useRef(null);
  const imgs = useRef([]);
  const anims = useRef([]);

  useEffect(() => () => anims.current.forEach((a) => a?.cancel()), []);

  useEffect(() => {
    setSeen((n) => Math.max(n, i));
    if (reduced) {
      anims.current.forEach((a) => a?.cancel());
      return;
    }
    const img = imgs.current[i];
    const view = viewRef.current;
    if (!img || !view) return;
    let anim;
    const start = () => {
      anims.current[i]?.cancel();
      const travel = Math.max(0, img.offsetHeight - view.clientHeight);
      if (count === 1 && travel === 0) return;
      anim = img.animate(
        [{ transform: "translateY(0)" }, { transform: `translateY(${-travel}px)` }],
        {
          duration: travel ? Math.min(16000, Math.max(3500, travel * 11)) : 2600,
          delay: 1100,
          endDelay: count === 1 ? 0 : 1300,
          easing: "ease-in-out",
          fill: "both",
          iterations: count === 1 ? Infinity : 1,
          direction: count === 1 ? "alternate" : "normal",
        }
      );
      anims.current[i] = anim;
      anim.onfinish = () => setStep((n) => n + 1);
    };
    if (img.complete && img.naturalWidth) start();
    else img.addEventListener("load", start, { once: true });
    return () => {
      img.removeEventListener("load", start);
      if (anim?.playState === "running") anim.pause();
    };
  }, [step, i, count, reduced]);

  const hold = (on) => (e) => {
    if (e.pointerType !== "mouse") return;
    const a = anims.current[i];
    if (on && a?.playState === "running") a.pause();
    else if (!on && a?.playState === "paused") a.play();
  };

  return (
    <div
      className={`relative overflow-hidden h-[clamp(200px,44vw,430px)] ${COVER}`}
      style={{ background: grad }}
      data-dent="dark"
    >
      <span className="absolute inset-0 bg-white hero-breathe pointer-events-none" aria-hidden="true" />
      <div className="absolute left-[7%] right-[7%] top-[12%] bottom-0 flex flex-col rounded-t-[18px] overflow-hidden bg-[#F6F1E5] shadow-[0_18px_40px_rgba(20,14,3,.45)]">
        <div className="flex-none flex items-center gap-1.5 h-7 px-3.5 bg-[linear-gradient(160deg,#FBF7F0,#ECE4D4)]">
          <span className="w-2 h-2 rounded-full bg-[#E08A7C]" aria-hidden="true" />
          <span className="w-2 h-2 rounded-full bg-[#E7C173]" aria-hidden="true" />
          <span className="w-2 h-2 rounded-full bg-[#9DBF8A]" aria-hidden="true" />
          {count > 1 && count <= 8 && (
            <div className="ml-auto flex items-center">
              {shots.map((s, k) => (
                <button
                  type="button"
                  key={s.src}
                  className="h-7 px-[3px] flex items-center cursor-pointer"
                  aria-label={`${k + 1}번째 화면 보기`}
                  aria-current={k === i}
                  onClick={() => setStep(k)}
                >
                  <span
                    className={`block h-1.5 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none ${k === i ? "w-4 bg-gold-deep" : "w-1.5 bg-[#CFC6B2]"}`}
                  />
                </button>
              ))}
            </div>
          )}
          {count > 8 && (
            <div className="ml-auto flex items-center gap-0.5 text-[#8E877A]">
              <button
                type="button"
                className="h-7 w-6 flex items-center justify-center cursor-pointer hover:text-gold-deep"
                aria-label="이전 화면"
                onClick={() => setStep((i - 1 + count) % count)}
              >
                <ChevronLeft size={14} />
              </button>
              <span className="font-display text-[11px] tracking-[.06em] tabular-nums min-w-[42px] text-center" aria-live="off">
                {i + 1} / {count}
              </span>
              <button
                type="button"
                className="h-7 w-6 flex items-center justify-center cursor-pointer hover:text-gold-deep"
                aria-label="다음 화면"
                onClick={() => setStep((i + 1) % count)}
              >
                <ChevronRight size={14} />
              </button>
            </div>
          )}
        </div>
        <button
          type="button"
          ref={viewRef}
          className="relative block w-full flex-1 min-h-0 overflow-hidden cursor-zoom-in"
          aria-label={`${shots[i].alt} 크게 보기`}
          onClick={() => onZoom(i)}
          onPointerEnter={hold(true)}
          onPointerLeave={hold(false)}
        >
          {shots.map((s, k) =>
            k <= seen + 1 ? (
              <img
                key={s.src}
                ref={(el) => { imgs.current[k] = el; }}
                src={s.src}
                alt=""
                draggable={false}
                className={`absolute top-0 left-0 w-full h-auto select-none transition-opacity duration-700 motion-reduce:transition-none ${k === i ? "opacity-100" : "opacity-0"}`}
              />
            ) : null
          )}
          <MediaTag anim={shots[i].anim} small className="absolute left-2.5 top-2.5 z-[1] pointer-events-none" />
        </button>
      </div>
      <span className="absolute inset-0 rounded-3xl shadow-[inset_5px_6px_14px_rgba(20,14,3,.5)] pointer-events-none" aria-hidden="true" />
    </div>
  );
}

const LB_KNOB =
  "absolute z-10 w-11 h-11 rounded-full flex items-center justify-center text-ink cursor-pointer squish clay-knob transition-transform duration-[250ms] hover:scale-110 motion-reduce:transition-none motion-reduce:hover:scale-100";

function Lightbox({ shots, start, onClose }) {
  const [i, setI] = useState(start);
  const [tall, setTall] = useState(false);
  const boxRef = useRef(null);
  const many = shots.length > 1;
  const count = shots.length;
  const s = shots[i];

  useEffect(() => {
    const opener = document.activeElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const buttons = () => [...boxRef.current.querySelectorAll("button, [tabindex='0']")];
    buttons()[0]?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") setI((n) => (n + 1) % count);
      else if (e.key === "ArrowLeft") setI((n) => (n - 1 + count) % count);
      else if (e.key === "Tab") {
        const list = buttons();
        const at = list.indexOf(document.activeElement);
        e.preventDefault();
        list[(at + (e.shiftKey ? -1 : 1) + list.length) % list.length]?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      opener?.focus?.();
    };
  }, [onClose, count]);

  return createPortal(
    <div
      ref={boxRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center px-[clamp(12px,6vw,84px)] py-16 font-sans"
      role="dialog"
      aria-modal="true"
      aria-label="스크린샷 크게 보기"
      onClick={onClose}
    >
      <div className="fade-in absolute inset-0 bg-[rgba(38,30,20,.74)] backdrop-blur-md" aria-hidden="true" />
      <button type="button" className={`${LB_KNOB} top-4 right-4`} aria-label="닫기" onClick={onClose}>
        <X size={18} />
      </button>
      {many && (
        <>
          <button
            type="button"
            className={`${LB_KNOB} left-3 sm:left-5 top-1/2 -mt-[22px]`}
            aria-label="이전 스크린샷"
            onClick={(e) => { e.stopPropagation(); setI((n) => (n - 1 + count) % count); }}
          >
            <ArrowLeft size={18} />
          </button>
          <button
            type="button"
            className={`${LB_KNOB} right-3 sm:right-5 top-1/2 -mt-[22px]`}
            aria-label="다음 스크린샷"
            onClick={(e) => { e.stopPropagation(); setI((n) => (n + 1) % count); }}
          >
            <ArrowRight size={18} />
          </button>
        </>
      )}
      <figure className="relative flex flex-col items-center min-h-0 max-w-full" onClick={(e) => e.stopPropagation()}>
        <div className="clay-place clay rounded-[26px] p-2.5 sm:p-3 min-h-0 flex" key={s.src}>
          <div
            className={`rounded-[16px] max-h-[calc(100dvh-190px)] ${tall ? "overflow-y-auto overscroll-contain w-[min(1180px,100%)]" : "overflow-hidden flex"}`}
            tabIndex={tall ? 0 : undefined}
          >
            <img
              src={s.src}
              alt={s.alt}
              draggable={false}
              onLoad={(e) => setTall(e.currentTarget.naturalHeight / e.currentTarget.naturalWidth > 0.8)}
              className={`select-none block ${tall ? "w-full h-auto" : "max-w-full max-h-[calc(100dvh-190px)] w-auto h-auto object-contain"}`}
            />
          </div>
        </div>
        <figcaption className="fade-in text-center text-[13px] text-cream/90 leading-[1.55] mt-4 break-keep">
          <MediaTag anim={s.anim} className="mr-2 align-[1px]" />
          {s.alt}
          {tall && <span className="ml-2 text-cream/60">스크롤해서 전체 보기</span>}
          {many && <span className="ml-2 text-cream/60">{i + 1} / {count}</span>}
        </figcaption>
      </figure>
    </div>,
    document.body
  );
}

export default function ProjectDetail({ project, onBack, onOpen }) {
  const p = project;
  const isToy = DATA.toys.includes(p);
  const group = isToy ? DATA.toys : DATA.projects;
  const next = group.length > 1 ? group[(group.indexOf(p) + 1) % group.length] : null;
  const [zoom, setZoom] = useState(null);
  const closeZoom = useCallback(() => setZoom(null), []);
  const [showAll, setShowAll] = useState(false);
  const shots = p.shots ?? [];
  const reel = shots.filter((s) => !s.minor);
  const many = shots.length > 12;
  const listed = many && !showAll ? shots.slice(0, 8) : shots;
  const ins = INSIGHTS[p.id] ?? {};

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

      <div className="sticky top-[76px] z-10 w-fit mb-[18px]">
        <button
          {...placed(0, "inline-flex items-center gap-[9px] px-4 py-[9px] rounded-full text-[13.5px] cursor-pointer squish text-ink bg-[linear-gradient(160deg,#F8F3EA,#EDE6D6)] shadow-[3px_4px_8px_rgba(150,128,90,.32),inset_0_1px_1px_rgba(255,255,255,.85)]")}
          onClick={onBack}
        >
          <ArrowLeft size={16} />{isToy ? "Back to toys" : "Back to work"}
        </button>
      </div>

      <div {...placed(70, "relative mb-[18px]")}>
        <div
          className="absolute -inset-x-3 -inset-y-4 rounded-[44px] blur-2xl pointer-events-none"
          style={{ background: tint(p.mood, 0.35) }}
          aria-hidden="true"
        />
        <div className="clay rounded-[36px] p-4 relative">
          {reel.length ? (
            <Reel grad={p.grad} shots={reel} onZoom={(k) => setZoom(shots.indexOf(reel[k]))} />
          ) : (
            <IconCover grad={p.grad} Icon={p.icon} />
          )}
          <div className="pt-[22px] px-4 pb-2">
            <span className="text-[11px] tracking-[.14em] uppercase text-faint">{p.category}</span>
            <h1 className="font-display text-[clamp(30px,5vw,40px)] font-medium tracking-[-.015em] my-2">{p.title}</h1>
            <p className="text-[15px] text-soft">{p.tagline}</p>
            <Chips items={p.keywords ?? p.tags} className="mt-4" pop popDelay={500} />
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
        <ul className="grid gap-[9px]">
          {p.overview.map((t, i) => (
            <li className={"relative pl-[18px] text-sm leading-[1.65] break-keep " + (i === 0 ? "text-[#3F3A33] font-medium" : "text-[#544E44]")} key={i}>
              <span className="absolute left-[3px] top-[.62em] w-[6px] h-[6px] rounded-full bg-gold-deep" aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
      </div>

      <h2 {...placed(440, SEC_H)}>Screen<span className="text-gold-deep">shots</span><SecBar mood={p.mood} /></h2>
      {shots.length ? (
        <div className="mb-[22px]">
          <div
            className={`grid items-start ${
              many
                ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3"
                : shots.length === 1
                  ? "grid-cols-1 gap-4"
                  : shots.length > 4 || shots.length === 3
                    ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                    : "grid-cols-1 sm:grid-cols-2 gap-4"
            }`}
          >
            {listed.map((s, i) => (
              <div
                {...placed(490 + Math.min(i, 8) * 45, `clay w-full ${many ? "rounded-[24px] p-2.5" : "rounded-[32px] p-3.5"} ${shots.length === 1 ? "max-w-[680px] mx-auto" : ""}`)}
                key={s.src}
              >
                <button
                  type="button"
                  className={`group relative block w-full aspect-[16/10] overflow-hidden cursor-zoom-in ${many ? "rounded-[16px]" : "rounded-[22px]"}`}
                  data-dent="dark"
                  aria-label={`${s.alt} 크게 보기`}
                  onClick={() => setZoom(i)}
                >
                  <img
                    src={s.src}
                    alt={s.alt}
                    loading="lazy"
                    draggable={false}
                    className="block w-full h-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(.2,.7,.3,1)] group-hover:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <span className="absolute inset-0 rounded-[inherit] shadow-[inset_5px_6px_14px_rgba(20,14,3,.5)] pointer-events-none" aria-hidden="true" />
                  <MediaTag anim={s.anim} small={many} className={`absolute pointer-events-none ${many ? "left-2 top-2" : "left-2.5 top-2.5"}`} />
                  <span
                    className={`absolute rounded-full flex items-center justify-center text-ink clay-knob transition-transform duration-[250ms] group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${many ? "right-2 bottom-2 w-7 h-7" : "right-2.5 bottom-2.5 w-9 h-9"}`}
                    aria-hidden="true"
                  >
                    <Maximize2 size={many ? 12 : 15} />
                  </span>
                </button>
                {s.title && (
                  <div className={`flex items-baseline gap-2 ${many ? "px-1.5 pt-2 pb-0.5" : "px-2 pt-3 pb-1"}`}>
                    <span className="font-display text-[11px] tracking-[.1em] text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                    <span className={`text-[#544E44] break-keep ${many ? "text-[12.5px] leading-[1.4]" : "text-[13.5px]"}`}>{s.title}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
          {many && (
            <button
              type="button"
              className="clay lift squish mt-4 mx-auto flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] text-ink cursor-pointer"
              aria-expanded={showAll}
              onClick={() => setShowAll((v) => !v)}
            >
              {showAll ? "접기" : `나머지 ${shots.length - listed.length}장 더 보기`}
              <ChevronDown size={15} className={`transition-transform duration-300 motion-reduce:transition-none ${showAll ? "rotate-180" : ""}`} />
            </button>
          )}
        </div>
      ) : (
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
      )}

      <h2 {...placed(600, SEC_H)}>What I <span className="text-gold-deep">built</span><SecBar mood={p.mood} /></h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-[22px]">
        {p.features.map((f, i) => {
          const FI = f.icon;
          return (
            <div {...placed(650 + i * 50, "feature-card clay lift rounded-3xl px-5 py-[18px]")} key={i}>
              <span className="feature-icon w-11 h-11 rounded-[14px] flex items-center justify-center text-gold-deep mb-3 bg-[linear-gradient(160deg,#FBF7F0,#ECE4D4)] shadow-[3px_4px_7px_rgba(150,128,90,.3),inset_2px_2px_3px_rgba(255,255,255,.9)]">
                <FI size={20} />
              </span>
              <h4 className="font-display text-base font-medium mb-[5px]">{f.title}</h4>
              <p className="text-[12.5px] text-soft leading-[1.55] break-keep">{f.desc}</p>
            </div>
          );
        })}
      </div>

      {(ins.part?.others || ins.part?.ai) && (
        <>
          <h2 {...placed(760, SEC_H)}>Team <span className="text-gold-deep">&amp; AI</span><SecBar mood={p.mood} /></h2>
          <div {...placed(790, "mb-[22px]")}><PartCard part={ins.part} /></div>
        </>
      )}

      {ins.code?.length > 0 && (
        <>
          <h2 {...placed(800, SEC_H)}>Code I <span className="text-gold-deep">wrote</span><SecBar mood={p.mood} /></h2>
          <div {...placed(820, "flex flex-col gap-4 mb-[22px]")}>
            {ins.code.map((c) => <CodeCard key={c.title} c={c} />)}
          </div>
        </>
      )}

      {ins.decisions?.length > 0 && (
        <>
          <h2 {...placed(820, SEC_H)}>Decisions <span className="text-gold-deep">I fixed</span><SecBar mood={p.mood} /></h2>
          <p {...placed(830, "text-[13px] text-soft -mt-2 mb-3.5")}>처음 정한 방식이 문제가 돼서 고친 기록입니다.</p>
          <div {...placed(840, "flex flex-col gap-4 mb-[22px]")}>
            {ins.decisions.map((d) => <DecisionCard key={d.title} d={d} />)}
          </div>
        </>
      )}

      {ins.retro && (
        <>
          <h2 {...placed(850, SEC_H)}>Retro<span className="text-gold-deep">spective</span><SecBar mood={p.mood} /></h2>
          <div {...placed(860, "mb-[22px]")}><RetroCard r={ins.retro} /></div>
        </>
      )}

      <h2 {...placed(870, SEC_H)}>Built <span className="text-gold-deep">with</span><SecBar mood={p.mood} /></h2>
      <div {...placed(880, "clay rounded-[30px] px-7 py-6 mb-[22px]")}>
        <Chips items={p.stack ?? p.tags} pop popDelay={1200} />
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

      {next && (
        <button
          {...placed(980, "clay lift squish rounded-[32px] p-4 flex gap-[18px] items-center cursor-pointer text-left w-full mb-5")}
          onClick={() => onOpen(next.id)}
        >
          <div className="flex-1 min-w-0">
            <div className="font-display text-xs tracking-[.1em] text-gold-deep">{isToy ? "Next toy" : "Next project"}</div>
            <h3 className="font-display text-[21px] font-medium mt-0.5 mb-1.5">{next.title}</h3>
          </div>
          <span className="hidden sm:flex w-10 h-10 rounded-full flex-none items-center justify-center text-ink clay-knob">
            <ArrowRight size={18} />
          </span>
        </button>
      )}

      {zoom !== null && <Lightbox shots={shots} start={zoom} onClose={closeZoom} />}
    </div>
  );
}
