import { Github, Mail, PenLine, ArrowUpRight, FileDown } from "lucide-react";
import { DATA } from "../data/content";
import Section from "./Section";

const LINK =
  "group inline-flex items-center gap-2.5 rounded-full pl-4 pr-3.5 py-2.5 text-[13.5px] text-ink cursor-pointer squish clay-knob transition-transform duration-[250ms] hover:-translate-y-[3px] motion-reduce:transition-none motion-reduce:hover:translate-y-0";
const OUT =
  "text-gold-deep transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0";

export default function Contact() {
  const c = DATA.contact;
  return (
    <Section id="contact">
      {(inView, reveal) => (
        <div className={`clay rounded-[44px] p-4 ${reveal}`} style={{ animationDelay: "80ms" }}>
          <div
            className="relative overflow-hidden rounded-[32px] px-[clamp(26px,5vw,56px)] py-[clamp(34px,6vw,64px)] text-cream bg-[linear-gradient(140deg,#33355A_0%,#63504A_52%,#BE8850_100%)] shadow-[inset_5px_6px_14px_rgba(20,14,3,.5)]"
            data-dent="dark"
          >
            <span className="absolute -right-16 -bottom-24 w-[340px] h-[340px] rounded-full bg-[radial-gradient(circle,rgba(242,188,121,.5),rgba(242,188,121,0)_68%)] pointer-events-none" aria-hidden="true" />
            <span className="contact-moon absolute top-5 right-5 w-[46px] h-[46px] sm:top-[14%] sm:right-[9%] sm:w-[74px] sm:h-[74px] rounded-full bg-[radial-gradient(circle_at_42%_38%,#D9CDB2,#B7AA8D)] opacity-90 pointer-events-none" aria-hidden="true" />
            <div className="relative">
              <div className="text-[11px] tracking-[.16em] uppercase text-cream/70">Contact</div>
              <h2 className="font-display text-[clamp(30px,5.4vw,50px)] leading-[1.12] font-semibold tracking-[-.015em] mt-3 whitespace-pre-line">
                {c.heading}
              </h2>
              <p className="text-[14.5px] text-cream/85 leading-[1.6] mt-4 break-keep max-w-[460px]">{c.note}</p>
              <div className="flex flex-wrap gap-3 mt-7">
                <a
                  className="group inline-flex items-center gap-2.5 rounded-full pl-5 pr-4 py-3 text-[14px] font-medium cursor-pointer squish bg-[linear-gradient(150deg,#F3DC9E,#D6A143)] text-[#5A4210] shadow-[4px_7px_14px_rgba(30,20,5,.4),inset_0_1px_1px_rgba(255,255,255,.6),inset_-2px_-3px_5px_rgba(150,100,20,.35)] transition-transform duration-[250ms] hover:-translate-y-[3px] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  href={`mailto:${c.email}`}
                >
                  <Mail size={17} />
                  {c.email}
                  <ArrowUpRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
                </a>
                {DATA.resume && (
                  <a className={LINK} href={DATA.resume} download="임영훈_이력서.pdf">
                    <FileDown size={17} />이력서 PDF
                  </a>
                )}
                <a className={LINK} href={c.github} target="_blank" rel="noreferrer">
                  <Github size={17} />GitHub<ArrowUpRight size={15} className={OUT} />
                </a>
                <a className={LINK} href={c.blog} target="_blank" rel="noreferrer">
                  <PenLine size={17} />Blog<ArrowUpRight size={15} className={OUT} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}
