import { Github, PenLine, Mail } from "lucide-react";
import { DATA } from "../data/content";
import Section from "./Section";

const SICON =
  "w-[46px] h-[46px] rounded-full flex items-center justify-center text-ink cursor-pointer squish bg-[linear-gradient(160deg,#FBF7F0,#ECE4D4)] shadow-[4px_6px_12px_rgba(150,128,90,.36),inset_2px_2px_3px_rgba(255,255,255,.9),inset_-2px_-3px_5px_rgba(170,144,100,.34)] transition-transform duration-[250ms] hover:-translate-y-[3px] motion-reduce:transition-none motion-reduce:hover:translate-y-0";

export default function Contact() {
  const c = DATA.contact;
  return (
    <Section id="contact">
      {(inView, reveal) => (
        <>
          <div className={`clay rounded-[42px] px-6 py-11 text-center flex flex-col items-center ${reveal}`}>
            <span className="text-[11px] tracking-[.14em] uppercase text-faint">Contact</span>
            <h2 className="font-display text-[clamp(28px,4.4vw,42px)] font-medium leading-[1.1] whitespace-pre-line mt-2">{c.heading}</h2>
            <a
              className="inline-flex items-center gap-2.5 mt-[18px] px-6 py-[13px] rounded-full text-[14.5px] squish bg-[linear-gradient(160deg,#F8F3EA,#EDE6D6)] shadow-[0_3px_7px_rgba(176,160,120,.4),inset_0_1px_1px_rgba(255,255,255,.85)]"
              href={`mailto:${c.email}`}
            >
              <span className="w-[7px] h-[7px] rounded-full bg-gold" />{c.email}
            </a>
            <div className="flex gap-3 mt-6">
              <a className={SICON} href={c.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19} /></a>
              <a className={SICON} href={c.blog} target="_blank" rel="noreferrer" aria-label="Blog"><PenLine size={19} /></a>
              <a className={SICON} href={`mailto:${c.email}`} aria-label="Email"><Mail size={19} /></a>
            </div>
          </div>
          <p className="text-center text-xs text-faint pt-[34px] pb-2">© 2026 — {DATA.name} · Made with care</p>
        </>
      )}
    </Section>
  );
}
