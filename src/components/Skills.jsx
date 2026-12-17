import { DATA } from "../data/content";
import Chips from "./Chips";
import Section from "./Section";

export default function Skills() {
  return (
    <Section id="skills" title="Skills" subtitle="점(●)이 있는 건 요즘 회사에서 주로 쓰는 기술입니다">
      {(inView, reveal) => (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[18px]">
          {DATA.skills.map((s, i) => (
            <div
              className={`skill-card clay relative overflow-hidden rounded-[26px] px-7 py-6 ${reveal}`}
              style={{ animationDelay: `${120 + i * 70}ms`, "--tone": s.tone }}
              key={s.cat}
            >
              <span className="skill-glow" aria-hidden="true" />
              <h4 className="relative font-display text-[17px] font-medium flex items-center gap-2.5 mb-4">
                <span className="skill-dot" aria-hidden="true" />
                {s.cat}
                <span className="skill-count ml-auto font-display text-[12px] tracking-[.08em]">{String(s.items.length).padStart(2, "0")}</span>
              </h4>
              <Chips items={s.items} main={s.main} className="relative" pop={inView} popDelay={280 + i * 70} tone={s.tone} />
            </div>
          ))}
        </div>
      )}
    </Section>
  );
}
