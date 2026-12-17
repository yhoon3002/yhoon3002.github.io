import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { DATA } from "../data/content";
import Chips from "./Chips";
import { InsightBadges } from "./Insights";
import Section from "./Section";
import useTilt from "../hooks/useTilt";

const LINK =
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] text-ink cursor-pointer squish clay-knob transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0";

function ToyCard({ p, index, reveal, onOpen }) {
  const Icon = p.icon;
  const { ref, handlers } = useTilt();
  const { onPointerEnter, onPointerMove, onPointerLeave } = handlers;
  return (
    <article
      ref={ref}
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={`work-card clay lift select-none rounded-[32px] p-4 flex flex-col text-left ${reveal}`}
      style={{ animationDelay: `${120 + index * 90}ms` }}
    >
      <span
        className="relative overflow-hidden w-full aspect-[16/10] rounded-[22px] flex-none flex items-center justify-center text-white/[.92]"
        style={{ background: p.grad }}
        data-dent="dark"
      >
        {p.thumb ? (
          <img src={p.thumb} alt="" loading="lazy" draggable={false} className="work-thumb absolute inset-0 w-full h-full object-cover" />
        ) : (
          <Icon size={40} />
        )}
        <span className="absolute inset-0 rounded-[22px] shadow-[inset_4px_5px_10px_rgba(20,14,3,.5)] pointer-events-none" aria-hidden="true" />
        {p.badge && (
          <span className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-medium text-white bg-black/45 backdrop-blur-sm">
            {p.badge}
          </span>
        )}
      </span>
      <div className="flex-1 px-2 pt-4">
        <div className="font-display text-xs tracking-[.1em] text-gold-deep">{p.num}</div>
        <h3 className="font-display text-[21px] font-medium mt-0.5 mb-1.5">{p.title}</h3>
        <p className="text-[13.5px] text-soft leading-normal break-keep">{p.tagline}</p>
        <Chips items={p.tags} className="mt-[11px]" />
        <InsightBadges id={p.id} className="mt-3" />
      </div>
      <div className="flex items-center gap-2 px-2 pt-4 pb-1">
        {p.links?.live && (
          <a className={LINK} href={p.links.live} target="_blank" rel="noreferrer">
            <ExternalLink size={14} />Live
          </a>
        )}
        {p.links?.github && (
          <a className={LINK} href={p.links.github} target="_blank" rel="noreferrer">
            <Github size={14} />GitHub
          </a>
        )}
        <button
          type="button"
          className="go-knob clay-knob w-11 h-11 ml-auto rounded-full flex-none text-ink cursor-pointer"
          aria-label={`${p.title} 상세 보기`}
          onClick={() => onOpen(p.id)}
        >
          <span className="go-clip">
            <ArrowUpRight size={18} className="go-arrow" />
          </span>
        </button>
      </div>
    </article>
  );
}

export default function Toys({ onOpen }) {
  if (!DATA.toys?.length) return null;
  return (
    <Section
      id="toys"
      title={<>Toy <span className="text-gold-deep">projects</span></>}
      subtitle="만들고 싶어서 시작한 개인 프로젝트입니다"
    >
      {(inView, reveal) => (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[18px]">
          {DATA.toys.map((p, i) => (
            <ToyCard key={p.id} p={p} index={i} reveal={reveal} onOpen={onOpen} />
          ))}
        </div>
      )}
    </Section>
  );
}
