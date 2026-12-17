import { ArrowUpRight, BriefcaseBusiness, Flag, FlaskConical, GraduationCap, BookOpen } from "lucide-react";
import { DATA } from "../data/content";
import Chips from "./Chips";
import Section from "./Section";
import useInView from "../hooks/useInView";
import useScrollProgress from "../hooks/useScrollProgress";

const KIND = {
  work: { Icon: BriefcaseBusiness, tone: "#D6A143", label: "재직" },
  camp: { Icon: Flag, tone: "#4F9C94", label: "부트캠프" },
  research: { Icon: FlaskConical, tone: "#9B7BB8", label: "연구" },
  school: { Icon: GraduationCap, tone: "#6B8CAE", label: "학업" },
  self: { Icon: BookOpen, tone: "#C96B3B", label: "개인" },
};

function TimelineCard({ e, onOpen }) {
  const kind = KIND[e.kind] ?? KIND.work;
  const KIcon = kind.Icon;
  const [ref, lit, reveal] = useInView({ threshold: 0.45, rootMargin: "0px 0px -15% 0px" });
  return (
    <div ref={ref} className={`clay relative rounded-[26px] px-[26px] py-[22px] ${reveal}`} style={{ "--tone": kind.tone }}>
      <span
        className={
          "exp-dot absolute -left-[31px] sm:-left-[37px] top-[26px] w-5 h-5 rounded-full transition-[transform,filter,opacity] duration-500" +
          (lit ? "" : " scale-[.55] opacity-60 saturate-0")
        }
        aria-hidden="true"
      >
        {lit && (
          <span className="exp-ping absolute inset-0 rounded-full animate-[dot-ping_.7s_ease-out_1_both] motion-reduce:animate-none" />
        )}
      </span>
      <span className="exp-badge float-right ml-3 mb-1 inline-flex items-center gap-1.5 rounded-full pl-2 pr-3 py-1.5 text-[11.5px]">
        <span className="exp-badge-icon w-6 h-6 rounded-full flex items-center justify-center text-white">
          <KIcon size={13} />
        </span>
        {kind.label}
      </span>
      <div className="text-[12.5px] font-medium text-gold-deep">{e.period}</div>
      <div className="font-display text-[19px] font-medium mt-[3px] mb-2">{e.role}</div>
      <p className="text-[13.5px] text-soft leading-[1.55] mb-3.5 break-keep">{e.desc}</p>
      {e.points?.length > 0 && (
        <ul className="flex flex-col gap-3 mb-4 pl-4 border-l-2 border-[#E4DCCB]">
          {e.points.map((pt) => (
            <li key={pt.title}>
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                {pt.id ? (
                  <button
                    type="button"
                    className="group inline-flex items-center gap-1 text-[14px] font-medium text-ink cursor-pointer text-left transition-colors duration-200 hover:text-gold-deep"
                    onClick={() => onOpen(pt.id)}
                  >
                    {pt.title}
                    <ArrowUpRight
                      size={14}
                      className="flex-none text-gold-deep transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                      aria-hidden="true"
                    />
                  </button>
                ) : (
                  <span className="text-[14px] font-medium text-ink">{pt.title}</span>
                )}
                {pt.when && <span className="text-[12px] text-faint">{pt.when}</span>}
              </div>
              <p className="text-[13px] text-soft leading-[1.55] mt-0.5 break-keep">{pt.desc}</p>
            </li>
          ))}
        </ul>
      )}
      {e.tags.length > 0 && <Chips items={e.tags} />}
    </div>
  );
}

export default function Experience({ onOpen }) {
  const railRef = useScrollProgress();
  return (
    <Section id="experience" title="Experience" subtitle="지금까지 걸어온 길">
      <div
        ref={railRef}
        className="relative pl-[34px] sm:pl-11 flex flex-col gap-4 before:content-[''] before:absolute before:left-3.5 before:top-3.5 before:bottom-3.5 before:w-1.5 before:rounded-[3px] before:bg-[#E7DFCF] before:shadow-[inset_1px_2px_3px_rgba(160,140,100,.5)]"
      >
        <span
          className="absolute left-3.5 top-3.5 w-1.5 rounded-[3px] bg-[linear-gradient(180deg,#EAC97E,#D0982F)] shadow-[0_1px_3px_rgba(214,161,67,.35)]"
          style={{ height: "calc((100% - 28px) * var(--progress, 0))" }}
          aria-hidden="true"
        />
        {DATA.experience.map((e, i) => (
          <TimelineCard e={e} onOpen={onOpen} key={i} />
        ))}
      </div>
    </Section>
  );
}
