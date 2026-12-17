import { useId, useState } from "react";
import { Play, SkipBack, SkipForward, Disc, Zap, Github, Mail, PenLine, UserRound, FileDown } from "lucide-react";
import { DATA } from "../data/content";
import Toggle from "./Toggle";
import useInView from "../hooks/useInView";
import useCountUp from "../hooks/useCountUp";

const RAIL_ICON =
  "w-11 h-11 rounded-full flex items-center justify-center text-ink cursor-pointer squish clay-knob transition-transform duration-[250ms] hover:-translate-y-[3px] motion-reduce:transition-none motion-reduce:hover:translate-y-0";

const SHAPES = {
  hero: {
    viewBox: "0 0 380 470",
    d: "M186 3 C 267 -2 344 28 362 96 C 377 152 379 235 373 300 C 367 372 340 437 264 456 C 205 471 122 470 74 448 C 22 424 4 366 3 296 C 2 228 0 148 22 92 C 45 33 108 8 186 3 Z",
  },
  open: {
    viewBox: "0 0 300 130",
    d: "M64 6 C 110 0 190 0 238 8 C 278 15 296 42 295 66 C 294 92 274 114 236 121 C 188 129 108 129 62 122 C 24 115 5 92 5 65 C 5 40 25 12 64 6 Z",
  },
  quote: {
    viewBox: "0 0 310 250",
    d: "M84 8 C 140 1 230 0 268 10 C 300 19 308 48 307 88 C 306 136 305 186 296 214 C 286 240 246 248 190 248 C 136 248 76 246 44 236 C 14 226 6 196 5 152 C 4 110 4 62 16 38 C 28 14 46 12 84 8 Z",
  },
  building: {
    viewBox: "0 0 320 140",
    d: "M62 8 C 120 0 220 0 262 8 C 302 16 316 44 315 70 C 314 98 296 122 254 130 C 208 138 104 138 60 130 C 20 122 4 96 4 68 C 4 42 22 14 62 8 Z",
  },
  rail: {
    viewBox: "0 0 76 240",
    d: "M38 3 C 58 3 72 16 73 42 C 74 90 74 150 73 198 C 72 224 58 237 38 237 C 18 237 4 224 3 198 C 2 150 2 90 3 42 C 4 16 18 3 38 3 Z",
  },
  stack: {
    viewBox: "0 0 300 250",
    d: "M70 7 C 130 0 226 0 262 9 C 292 17 296 44 296 92 C 296 140 294 194 284 218 C 272 244 220 247 156 247 C 96 247 48 244 26 228 C 6 212 4 178 4 128 C 4 84 6 40 22 24 C 36 10 40 11 70 7 Z",
  },
  stat: {
    viewBox: "0 0 320 150",
    d: "M70 8 C 130 -2 240 0 274 12 C 308 24 318 52 316 78 C 314 106 298 130 258 139 C 210 149 110 149 64 138 C 24 128 4 102 5 72 C 6 44 26 15 70 8 Z",
  },
  contact: {
    viewBox: "0 0 340 120",
    d: "M62 7 C 120 0 250 0 284 9 C 318 18 334 40 333 60 C 332 84 314 106 278 112 C 236 119 110 119 66 112 C 26 105 6 84 5 60 C 4 38 24 12 62 7 Z",
  },
  calendar: {
    viewBox: "0 0 300 260",
    d: "M64 8 C 120 0 228 0 264 10 C 292 18 296 46 296 96 C 296 150 294 208 282 230 C 268 254 212 256 150 256 C 92 256 44 252 24 234 C 4 216 4 176 4 120 C 4 76 6 40 24 24 C 40 10 34 12 64 8 Z",
  },
};

function ClayShape({ shape, panel, className = "", style, inner = "", children }) {
  const id = useId().replace(/[:]/g, "");
  const { viewBox, d } = SHAPES[shape];
  const [w, h] = viewBox.split(" ").slice(2).map(Number);
  const s = panel ? 1 - (2 * (panel.rim ?? 14)) / Math.min(w, h) : 0;
  const t = panel ? `translate(${(w * (1 - s)) / 2} ${(h * (1 - s)) / 2}) scale(${s})` : "";
  return (
    <div className={`relative ${className}`} style={style}>
      <svg
        viewBox={viewBox}
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full overflow-visible pointer-events-none [filter:drop-shadow(6px_14px_16px_rgba(150,128,90,.38))]"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={`c${id}`}><path d={d} /></clipPath>
          {panel && <clipPath id={`p${id}`}><path d={d} transform={t} /></clipPath>}
          {panel?.defs}
        </defs>
        <path d={d} fill="#F6F1E5" />
        <g clipPath={`url(#c${id})`}>
          <path d={d} fill="none" stroke="rgba(255,255,255,.85)" strokeWidth="9" transform="translate(3,4)" style={{ filter: "blur(4px)" }} />
          <path d={d} fill="none" stroke="rgba(170,144,100,.4)" strokeWidth="11" transform="translate(-4,-6)" style={{ filter: "blur(6px)" }} />
        </g>
        {panel && (
          <>
            <g transform={t}>
              <path d={d} fill={panel.fill} />
              {panel.overlay && <path d={d} fill={panel.overlay} />}
            </g>
            <g clipPath={`url(#p${id})`}>
              <path
                d={d}
                fill="none"
                stroke={panel.inset ?? "rgba(20,14,3,.45)"}
                strokeWidth="12"
                transform={`${t} translate(5,6)`}
                style={{ filter: "blur(6px)" }}
              />
            </g>
          </>
        )}
      </svg>
      <div className={`relative h-full ${inner}`}>{children}</div>
    </div>
  );
}

function StatCounter({ start }) {
  const count = useCountUp(DATA.stat.value, start);
  return (
    <>
      {count}
      {DATA.stat.suffix}
    </>
  );
}

function CalendarGrid() {
  const now = new Date();
  const year = now.getFullYear();
  const monthName = now.toLocaleString("en-US", { month: "long" });
  const today = now.getDate();
  const lead = (new Date(year, now.getMonth(), 1).getDay() + 6) % 7;
  const days = new Date(year, now.getMonth() + 1, 0).getDate();
  return (
    <>
      <div className="font-display text-[19px] font-semibold text-gold-deep mb-3">
        {monthName} {year}
      </div>
      <div className="grid grid-cols-7 gap-y-[7px] text-center text-[12px]">
        {["M", "T", "W", "T", "F", "S", "S"].map((w, i) => (
          <span key={i} className="text-faint font-medium">{w}</span>
        ))}
        {Array.from({ length: lead }, (_, i) => (
          <span key={`b${i}`} />
        ))}
        {Array.from({ length: days }, (_, i) => {
          const d = i + 1;
          return d === today ? (
            <span key={d} className="w-6 h-6 mx-auto flex items-center justify-center rounded-full bg-gold text-white font-medium shadow-[0_2px_5px_rgba(214,161,67,.5)]">
              {d}
            </span>
          ) : (
            <span key={d} className="text-soft">{d}</span>
          );
        })}
      </div>
    </>
  );
}

const HERO_PANEL = {
  rim: 15,
  fill: "url(#heroGrad)",
  overlay: "url(#heroGlow)",
  inset: "rgba(20,14,3,.5)",
  defs: (
    <>
      <linearGradient id="heroGrad" x1="0" y1="0" x2=".9" y2="1">
        <stop offset="0" stopColor="#33355A" />
        <stop offset=".52" stopColor="#63504A" />
        <stop offset="1" stopColor="#BE8850" />
      </linearGradient>
      <radialGradient id="heroGlow" cx=".8" cy=".92" r=".55">
        <stop offset="0" stopColor="rgba(242,188,121,.55)" />
        <stop offset="1" stopColor="rgba(242,188,121,0)" />
      </radialGradient>
    </>
  ),
};

const OPEN_PANEL = {
  rim: 11,
  fill: "url(#openGrad)",
  inset: "rgba(60,80,110,.3)",
  defs: (
    <linearGradient id="openGrad" x1="0" y1="0" x2=".1" y2="1">
      <stop offset="0" stopColor="#AFCEE9" />
      <stop offset=".6" stopColor="#BFD3DF" />
      <stop offset="1" stopColor="#DCDCC9" />
    </linearGradient>
  ),
};

const STAT_PANEL = {
  rim: 13,
  fill: "url(#statGrad)",
  inset: "rgba(30,35,50,.42)",
  defs: (
    <linearGradient id="statGrad" x1="0" y1="0" x2=".1" y2="1">
      <stop offset="0" stopColor="#8CA0B8" />
      <stop offset=".55" stopColor="#A08A6B" />
      <stop offset="1" stopColor="#BE8B50" />
    </linearGradient>
  ),
};

export default function WidgetBoard() {
  const d = DATA;
  const [boardRef, boardIn, reveal] = useInView();
  const [stack, setStack] = useState(d.stack);
  const flip = (label) =>
    setStack((s) => s.map((x) => (x.label === label ? { ...x, on: !x.on } : x)));
  const delay = (i) => ({ animationDelay: `${i * 70}ms` });

  return (
    <div className="grid gap-5 grid-cols-1 md:grid-cols-[59fr_41fr] pt-2" id="top" ref={boardRef}>
      <ClayShape
        shape="hero"
        panel={HERO_PANEL}
        className={`lift min-h-[420px] ${reveal}`}
        style={delay(0)}
        inner="flex"
      >
        <div className="flex-1 relative flex flex-col justify-end p-[clamp(30px,4vw,50px)] text-cream" data-dent="dark">
          <span
            className="absolute top-[9%] right-[11%] w-[86px] h-[86px] rounded-full bg-[radial-gradient(circle_at_42%_38%,#D9CDB2,#B7AA8D)] opacity-90"
            aria-hidden="true"
          />
          <div className="relative">
            <div className="flex items-baseline gap-3 flex-wrap">
              <h1 className="font-display text-[clamp(44px,5.5vw,56px)] leading-none font-semibold tracking-[-.02em]">{d.name}</h1>
              <span className="font-display text-[18px] text-cream/70">{d.nick}</span>
            </div>
            <div className="text-[15px] text-cream/90 font-medium mt-2.5">{d.role}</div>
            <p className="text-[14px] text-cream/80 leading-[1.6] mt-2 max-w-[400px] break-keep">{d.headline}</p>
            <div className="flex flex-wrap items-center gap-2.5 mt-4">
            {d.openToWork && (
              <span className="inline-flex items-center gap-[9px] px-[18px] py-[9px] rounded-full text-[13px] font-medium bg-[linear-gradient(160deg,#F9EED2,#EBD8A9)] text-[#96690F] shadow-[4px_6px_12px_rgba(60,40,10,.38),inset_2px_2px_3px_rgba(255,255,255,.85),inset_-2px_-3px_5px_rgba(165,130,60,.4)]">
                <span className="w-[7px] h-[7px] rounded-full bg-gold shadow-[0_1px_2px_rgba(120,90,20,.4),inset_0_1px_1px_rgba(255,255,255,.5)]" />Open to work
              </span>
            )}
            {d.resume && (
              <a
                href={d.resume}
                download="임영훈_이력서.pdf"
                className="inline-flex items-center gap-2 px-[18px] py-[9px] rounded-full text-[13px] font-medium text-cream border border-cream/40 hover:bg-cream/10 transition-colors motion-reduce:transition-none"
              >
                <FileDown size={15} />이력서 PDF
              </a>
            )}
            </div>
          </div>
        </div>
      </ClayShape>

      <div className="flex flex-col gap-5">
        <ClayShape
          shape="open"
          panel={OPEN_PANEL}
          className={`lift ${reveal}`}
          style={delay(1)}
          inner="pl-12 pr-14 py-7 flex flex-row items-center gap-5"
        >
          <span className="w-[52px] h-[52px] rounded-full flex-none ml-1 bg-[radial-gradient(circle_at_38%_32%,#F2D488,#CE9838)] shadow-[0_5px_12px_rgba(150,110,30,.35),inset_0_2px_3px_rgba(255,255,255,.55)]" aria-hidden="true" />
          <div className="ml-auto text-right">
            <div className="font-display text-[32px] font-semibold leading-[1.02] text-ink">{d.status.title}</div>
            <div className="text-[12.5px] text-[#5E6C79] mt-1">{d.status.note}</div>
          </div>
        </ClayShape>

        <ClayShape
          shape="quote"
          className={`lift flex-1 ${reveal}`}
          style={delay(2)}
          inner="px-10 py-10"
        >
          <h4 className="font-display text-[20px] font-semibold mb-3">Summary</h4>
          <dl className="grid grid-cols-[84px_1fr] gap-x-4 gap-y-[11px] text-[14px]">
            {d.summary.map((r) => (
              <div className="contents" key={r.k}>
                <dt className="text-soft">{r.k}</dt>
                <dd className="text-ink font-medium break-keep">{r.v}</dd>
              </div>
            ))}
          </dl>
        </ClayShape>

        <ClayShape
          shape="building"
          className={`lift md:-mt-12 md:-ml-7 md:-mr-1 ${reveal}`}
          style={delay(3)}
          inner="px-9 py-7 flex flex-col"
        >
          <div className="flex items-center gap-4">
            <span className="w-[52px] h-[52px] rounded-[16px] flex-none bg-[linear-gradient(140deg,#6B4A8C,#3C3560)] shadow-[inset_3px_3px_7px_rgba(20,10,30,.55),inset_-1px_-1px_3px_rgba(255,255,255,.14)] flex items-center justify-center" aria-hidden="true">
              <Disc size={22} color="#EFE6FF" strokeWidth={2} />
            </span>
            <div>
              <div className="text-[11.5px] tracking-[.06em] text-soft">{d.building.label}</div>
              <div className="font-display text-[20px] font-semibold mt-0.5">{d.building.project}</div>
            </div>
          </div>
          <div className="h-2 rounded-[4px] mt-4 mb-3.5 relative bg-[#E4DCCB] shadow-[inset_1px_2px_4px_rgba(160,140,100,.55)]">
            <span
              className="absolute left-0 top-0 h-full rounded-[4px] bg-[linear-gradient(90deg,#E7C173,#D6A143)] transition-[width] duration-[1100ms] ease-out delay-150 motion-reduce:transition-none after:content-[''] after:absolute after:-right-1.5 after:top-1/2 after:-translate-y-1/2 after:w-[13px] after:h-[13px] after:rounded-full after:bg-white after:shadow-[0_1px_3px_rgba(0,0,0,.25)]"
              style={{ width: boardIn ? `${Math.round(d.building.progress * 100)}%` : "0%" }}
            />
          </div>
          <div className="flex justify-end items-center gap-4 pr-2 text-soft">
            <span className="w-8 h-8 rounded-full flex items-center justify-center clay-knob">
              <SkipBack size={14} />
            </span>
            <span className="w-10 h-10 rounded-full bg-[radial-gradient(circle_at_35%_30%,#EAC97E,#CE9838)] flex items-center justify-center text-white shadow-[3px_5px_10px_rgba(140,100,30,.5),inset_2px_2px_3px_rgba(255,255,255,.55),inset_-2px_-3px_4px_rgba(150,100,20,.4)]">
              <Play size={15} fill="currentColor" className="ml-0.5" />
            </span>
            <span className="w-8 h-8 rounded-full flex items-center justify-center clay-knob">
              <SkipForward size={14} />
            </span>
          </div>
        </ClayShape>
      </div>

      <div className={`flex gap-5 ${reveal}`} style={delay(4)}>
        <ClayShape shape="rail" className="lift self-stretch" inner="px-3.5 py-6 flex flex-col items-center justify-center gap-4">
          <a className={RAIL_ICON} href={d.contact.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a className={RAIL_ICON} href={`mailto:${d.contact.email}`} aria-label="Email"><Mail size={18} /></a>
          <a className={RAIL_ICON} href={d.contact.blog} target="_blank" rel="noreferrer" aria-label="Blog"><PenLine size={18} /></a>
        </ClayShape>
        <ClayShape shape="stack" className="lift flex-1" inner="px-9 py-7 flex flex-col">
          <h4 className="font-display text-[20px] font-semibold mb-2.5">Stack</h4>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-x-7">
            {stack.map((s) => (
              <div className="flex justify-between items-center gap-3 py-[10px] text-[14.5px] text-[#4A443A] whitespace-nowrap" key={s.label}>
                {s.label}<Toggle on={s.on} label={s.label} onToggle={() => flip(s.label)} />
              </div>
            ))}
          </div>
        </ClayShape>
      </div>

      <ClayShape
        shape="stat"
        panel={STAT_PANEL}
        className={`lift self-center w-full ${reveal}`}
        style={delay(5)}
        inner="pl-14 pr-12 py-10 flex flex-row items-center justify-between text-cream"
      >
        <div>
          <div className="font-display text-[44px] font-semibold leading-none tracking-[-.01em] drop-shadow-[0_2px_4px_rgba(40,35,20,.3)]">
            <StatCounter start={boardIn} />
          </div>
          <div className="text-[13px] text-cream/90 mt-1.5">{d.stat.label}</div>
        </div>
        <Zap size={38} className="text-[#F2DB9E] drop-shadow-[0_2px_5px_rgba(60,50,20,.4)]" fill="currentColor" aria-hidden="true" />
      </ClayShape>

      <a
        className={`block cursor-pointer self-start md:ml-[88px] md:-mr-8 ${reveal}`}
        style={delay(6)}
        href={`mailto:${d.contact.email}`}
      >
        <ClayShape shape="contact" className="lift squish" inner="px-9 py-7 flex items-center gap-6">
          <span className="w-[60px] h-[60px] flex-none rounded-full bg-[linear-gradient(145deg,#EDE7D8,#D3C9B2)] shadow-[inset_3px_4px_8px_rgba(20,14,3,.18)] flex items-center justify-center text-[#B0A691]" aria-hidden="true">
            <UserRound size={26} />
          </span>
          <div>
            <div className="font-display text-[20px] font-semibold">Let&rsquo;s build together</div>
            <div className="text-[13px] text-gold-deep mt-1">{d.contact.email}</div>
          </div>
        </ClayShape>
      </a>

      <ClayShape
        shape="calendar"
        className={`lift md:-mt-11 ${reveal}`}
        style={delay(7)}
        inner="px-9 py-7"
      >
        <CalendarGrid />
      </ClayShape>
    </div>
  );
}
