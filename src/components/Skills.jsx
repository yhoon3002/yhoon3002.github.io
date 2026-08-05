import { DATA } from "../data/content";
import Chips from "./Chips";
import Section from "./Section";

export default function Skills() {
  return (
    <Section id="skills" title="Skills" subtitle="주로 쓰는 도구들을 카테고리로 정리했어요">
      {(inView, reveal) => (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[18px]">
          {DATA.skills.map((s, i) => (
            <div className={`clay rounded-[26px] px-7 py-6 ${reveal}`} style={{ animationDelay: `${120 + i * 70}ms` }} key={s.cat}>
              <h4 className="font-display text-[17px] font-medium flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-gold" />{s.cat}
              </h4>
              <Chips items={s.items} pop={inView} popDelay={280 + i * 70} />
            </div>
          ))}
        </div>
      )}
    </Section>
  );
}
