import { DATA } from "../data/content";
import Chips from "./Chips";
import Section from "./Section";

export default function About() {
  const a = DATA.about;
  return (
    <Section id="about" title={<>About <span className="text-gold-deep">me</span></>}>
      {(inView, reveal) => (
        <div
          className={`about-card clay rounded-[40px] px-8 py-7 flex flex-col sm:flex-row gap-[26px] items-center text-center sm:text-left ${reveal}`}
          style={{ animationDelay: "80ms" }}
        >
          <span className="blob-morph w-24 h-24 flex-none rounded-[46%_54%_52%_48%/56%_46%_54%_44%] bg-[linear-gradient(145deg,#F2ECDF,#D8CEB9)] shadow-[inset_4px_5px_10px_rgba(20,14,3,.28)]" aria-hidden="true" />
          <div>
            <h3 className="font-display text-xl font-medium mb-2">{a.heading}</h3>
            <p className="text-[13.5px] text-soft leading-[1.6] mb-3.5">{a.body}</p>
            <Chips items={a.chips} className="justify-center sm:justify-start" />
          </div>
        </div>
      )}
    </Section>
  );
}
