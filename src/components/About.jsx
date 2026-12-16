import { useEffect, useRef } from "react";
import { DATA } from "../data/content";
import Chips from "./Chips";
import Section from "./Section";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

function BlobFace() {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    let raf = 0;
    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const k = Math.min(1, Math.hypot(dx, dy) / 260) / (Math.hypot(dx, dy) || 1);
        el.style.setProperty("--look-x", (dx * k).toFixed(3));
        el.style.setProperty("--look-y", (dy * k).toFixed(3));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <span
      ref={ref}
      className="blob-morph blob-face relative w-[104px] h-[104px] flex-none rounded-[46%_54%_52%_48%/56%_46%_54%_44%] bg-[radial-gradient(circle_at_36%_30%,#F6DC98,#D9A545_72%,#C58F2C)] shadow-[6px_10px_18px_rgba(150,110,30,.38),inset_3px_4px_6px_rgba(255,255,255,.55),inset_-4px_-6px_9px_rgba(140,95,20,.42)]"
      aria-hidden="true"
    >
      <span className="face absolute inset-0">
        <span className="cheek left-[17%]" />
        <span className="cheek right-[17%]" />
        <span className="eye left-[31%]" />
        <span className="eye right-[31%]" />
        <span className="mouth" />
      </span>
    </span>
  );
}

export default function About() {
  const a = DATA.about;
  return (
    <Section id="about" title={<>About <span className="text-gold-deep">me</span></>}>
      {(inView, reveal) => (
        <div
          className={`about-card clay rounded-[40px] px-8 py-7 flex flex-col sm:flex-row gap-[26px] items-center text-center sm:text-left ${reveal}`}
          style={{ animationDelay: "80ms" }}
        >
          <BlobFace />
          <div>
            <h3 className="font-display text-xl font-medium mb-2">{a.heading}</h3>
            <p className="text-[13.5px] text-soft leading-[1.6] mb-3.5 break-keep">{a.body}</p>
            <Chips items={a.chips} className="justify-center sm:justify-start" />
          </div>
        </div>
      )}
    </Section>
  );
}
