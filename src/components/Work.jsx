import { ArrowUpRight } from "lucide-react";
import { DATA } from "../data/content";
import Chips from "./Chips";
import { InsightBadges } from "./Insights";
import Section from "./Section";
import useTilt from "../hooks/useTilt";

function WorkCard({ p, index, reveal, onOpen }) {
  const Icon = p.icon;
  const { ref, handlers } = useTilt();
  const { onPointerEnter, onPointerMove, onPointerLeave } = handlers;
  return (
    <article
      ref={ref}
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={`work-card clay lift select-none rounded-[32px] p-4 flex flex-wrap sm:flex-nowrap gap-[18px] items-center text-left w-full ${reveal}`}
      style={{ animationDelay: `${120 + index * 90}ms` }}
    >
      <span
        className="relative overflow-hidden w-full sm:w-[150px] h-[120px] rounded-[22px] flex-none shadow-[inset_4px_5px_10px_rgba(20,14,3,.42)] flex items-center justify-center text-white/[.92]"
        style={{ background: p.grad }}
        data-dent="dark"
      >
        {p.thumb ? (
          <>
            <img
              src={p.thumb}
              alt=""
              loading="lazy"
              draggable={false}
              className="work-thumb absolute inset-0 w-full h-full object-cover"
            />
            <span className="absolute inset-0 rounded-[22px] shadow-[inset_4px_5px_10px_rgba(20,14,3,.5)] pointer-events-none" aria-hidden="true" />
          </>
        ) : (
          <Icon size={34} />
        )}
      </span>
      <div className="flex-1 min-w-0">
        <div className="font-display text-xs tracking-[.1em] text-gold-deep">{p.num}</div>
        <h3 className="font-display text-[21px] font-medium mt-0.5 mb-1.5">{p.title}</h3>
        <p className="text-[13.5px] text-soft leading-normal">{p.tagline}</p>
        <Chips items={p.tags} className="mt-[11px]" />
        <InsightBadges id={p.id} className="mt-3" />
      </div>
      <button
        type="button"
        className="go-knob clay-knob w-11 h-11 sm:mr-2 rounded-full flex-none text-ink cursor-pointer"
        aria-label={`${p.title} 상세 보기`}
        onClick={() => onOpen(p.id)}
      >
        <span className="go-clip">
          <ArrowUpRight size={18} className="go-arrow" />
        </span>
      </button>
    </article>
  );
}

export default function Work({ onOpen }) {
  return (
    <Section
      id="work"
      title={<>Selected <span className="text-gold-deep">work</span></>}
      subtitle="화살표를 누르면 자세한 내용을 볼 수 있습니다"
    >
      {(inView, reveal) => (
        <div className="flex flex-col gap-4">
          {DATA.projects.map((p, i) => (
            <WorkCard key={p.id} p={p} index={i} reveal={reveal} onOpen={onOpen} />
          ))}
        </div>
      )}
    </Section>
  );
}
