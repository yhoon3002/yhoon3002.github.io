import { ArrowUpRight } from "lucide-react";
import { DATA } from "../data/content";
import Chips from "./Chips";
import Section from "./Section";
import useTilt from "../hooks/useTilt";

function WorkCard({ p, index, reveal, onOpen }) {
  const Icon = p.icon;
  const { ref, handlers } = useTilt();
  return (
    <button
      ref={ref}
      {...handlers}
      className={`clay lift squish rounded-[32px] p-4 flex flex-wrap sm:flex-nowrap gap-[18px] items-center cursor-pointer text-left w-full ${reveal}`}
      style={{ animationDelay: `${120 + index * 90}ms` }}
      onClick={() => onOpen(p.id)}
    >
      <span
        className="w-full sm:w-[150px] h-[120px] rounded-[22px] flex-none shadow-[inset_4px_5px_10px_rgba(20,14,3,.42)] flex items-center justify-center text-white/[.92]"
        style={{ background: p.grad }}
        data-dent="dark"
      >
        <Icon size={34} />
      </span>
      <div className="flex-1 min-w-0">
        <div className="font-display text-xs tracking-[.1em] text-gold-deep">{p.num}</div>
        <h3 className="font-display text-[21px] font-medium mt-0.5 mb-1.5">{p.title}</h3>
        <p className="text-[13.5px] text-soft leading-normal">{p.tagline}</p>
        <Chips items={p.tags} className="mt-[11px]" />
      </div>
      <span className="hidden sm:flex w-10 h-10 rounded-full flex-none items-center justify-center text-ink clay-knob">
        <ArrowUpRight size={18} />
      </span>
    </button>
  );
}

export default function Work({ onOpen }) {
  return (
    <Section
      id="work"
      title={<>Selected <span className="text-gold-deep">work</span></>}
      subtitle="클릭하면 각 프로젝트 상세로 이어져요"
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
