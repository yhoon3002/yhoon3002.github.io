import { useState } from "react";
import { Play, SkipBack, SkipForward, Zap } from "lucide-react";
import { DATA } from "../data/content";
import Toggle from "./Toggle";
import useInView from "../hooks/useInView";
import useCountUp from "../hooks/useCountUp";

function StatCounter({ start }) {
  const count = useCountUp(DATA.stat.value, start);
  return (
    <>
      {count}
      {DATA.stat.suffix}
    </>
  );
}

export default function WidgetBoard() {
  const d = DATA;
  const [boardRef, boardIn, reveal] = useInView();
  const [stack, setStack] = useState(d.stack);
  const flip = (label) =>
    setStack((s) => s.map((x) => (x.label === label ? { ...x, on: !x.on } : x)));
  const delay = (i) => ({ animationDelay: `${i * 70}ms` });

  return (
    <div className="grid gap-[18px] grid-cols-1 md:grid-cols-3 auto-rows-[minmax(0,auto)] pt-2" id="top" ref={boardRef}>
      <header
        className={`clay lift md:col-span-2 md:row-span-2 rounded-[60px_48px_64px_52px] md:rounded-[112px_92px_122px_98px] min-h-[320px] md:min-h-[auto] p-4 flex ${reveal}`}
        style={delay(0)}
      >
        <div
          className="flex-1 relative overflow-hidden rounded-[98px_80px_106px_86px] bg-[radial-gradient(circle_at_78%_22%,rgba(242,188,121,.42),transparent_46%),linear-gradient(140deg,#2E3E5E,#7A5E4E_55%,#C98B54)] shadow-[inset_5px_6px_14px_rgba(20,14,3,.52)] flex flex-col justify-end p-[clamp(24px,3vw,38px)] text-cream"
          data-dent="dark"
        >
          <span className="absolute top-[clamp(24px,3vw,34px)] left-[clamp(24px,3vw,38px)] text-[11px] tracking-[.14em] uppercase text-cream/[.72]">{d.eyebrow}</span>
          <div>
            <div className="font-display text-[clamp(44px,6vw,60px)] leading-none font-medium tracking-[-.02em]">{d.name}</div>
            <div className="text-[15px] text-cream/90 mt-2">{d.role} — design &amp; code</div>
            {d.openToWork && (
              <span className="inline-flex items-center gap-[9px] self-start mt-4 px-4 py-2 rounded-full text-[13px] bg-[#F4E7C8] text-[#9A6E15] shadow-[0_3px_6px_rgba(120,90,20,.22),inset_0_1px_1px_rgba(255,255,255,.8)]">
                <span className="w-[7px] h-[7px] rounded-full bg-gold" />Open to work
              </span>
            )}
          </div>
        </div>
      </header>

      <section
        className={`clay lift px-6 py-[22px] flex flex-row items-center gap-4 rounded-[46%_54%_52%_48%/56%_46%_54%_44%] ${reveal}`}
        style={delay(1)}
      >
        <span className="w-11 h-11 rounded-full flex-none bg-[radial-gradient(circle_at_40%_36%,#F7D889,#D6A143)] shadow-[0_5px_11px_rgba(214,161,67,.42),inset_0_1px_2px_rgba(255,255,255,.6)]" aria-hidden="true" />
        <div>
          <div className="font-display text-2xl font-medium leading-[1.05]">{d.status.title}</div>
          <div className="text-[12.5px] text-soft">{d.status.note}</div>
        </div>
      </section>

      <section className={`clay lift px-6 py-[22px] flex flex-col rounded-[34px] ${reveal}`} style={delay(2)}>
        <div className="flex items-center gap-[13px]">
          <span className="w-[52px] h-[52px] rounded-[15px] flex-none bg-[linear-gradient(140deg,#6B4A8C,#3C3560)] shadow-[inset_3px_3px_7px_rgba(20,10,30,.55),inset_-1px_-1px_3px_rgba(255,255,255,.14)] flex items-center justify-center" aria-hidden="true">
            <Zap size={20} color="#EFE6FF" strokeWidth={2} />
          </span>
          <div>
            <div className="text-[11px] tracking-[.14em] uppercase text-faint">{d.building.label}</div>
            <div className="font-display text-[17px] font-medium">{d.building.project}</div>
          </div>
        </div>
        <div className="h-2 rounded-[4px] mt-[15px] mb-[9px] relative bg-[#E4DCCB] shadow-[inset_1px_2px_4px_rgba(160,140,100,.55)]">
          <span
            className="absolute left-0 top-0 h-full rounded-[4px] bg-[linear-gradient(90deg,#E7C173,#D6A143)] transition-[width] duration-[1100ms] ease-out delay-150 motion-reduce:transition-none after:content-[''] after:absolute after:-right-1.5 after:top-1/2 after:-translate-y-1/2 after:w-[13px] after:h-[13px] after:rounded-full after:bg-white after:shadow-[0_1px_3px_rgba(0,0,0,.25)]"
            style={{ width: boardIn ? `${Math.round(d.building.progress * 100)}%` : "0%" }}
          />
        </div>
        <div className="flex justify-center gap-[22px] text-soft mt-0.5">
          <SkipBack size={17} /><Play size={19} className="text-gold" fill="currentColor" /><SkipForward size={17} />
        </div>
      </section>

      <section className={`clay lift px-6 py-[22px] flex flex-col ${reveal}`} style={delay(3)}>
        <h4 className="font-display text-base font-medium mb-2">Stack</h4>
        {stack.map((s) => (
          <div className="flex justify-between items-center py-[7px] text-sm text-[#4A443A]" key={s.label}>
            {s.label}<Toggle on={s.on} label={s.label} onToggle={() => flip(s.label)} />
          </div>
        ))}
      </section>

      <section
        className={`clay lift px-6 py-[22px] flex flex-col justify-center rounded-[52%_48%_46%_54%/48%_54%_46%_52%] ${reveal}`}
        style={delay(4)}
      >
        <div className="font-display text-[42px] font-semibold leading-none tracking-[-.01em]">
          <StatCounter start={boardIn} />
        </div>
        <div className="flex items-center gap-1.5 text-[13px] text-soft mt-1.5">
          <Zap size={15} className="text-gold" />{d.stat.label}
        </div>
      </section>

      <section className={`clay lift px-6 py-[22px] flex flex-col justify-center rounded-[44px] ${reveal}`} style={delay(5)}>
        <span className="font-display text-[44px] text-gold leading-[.5] h-[26px]">&ldquo;</span>
        <p className="font-display text-lg font-medium italic leading-[1.35] mt-1.5">{d.quote.text}</p>
        <span className="text-[12.5px] text-soft mt-2.5">— {d.quote.author}</span>
      </section>
    </div>
  );
}
