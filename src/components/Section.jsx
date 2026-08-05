import useInView from "../hooks/useInView";

export const HEADING = "font-display text-[clamp(24px,3.4vw,30px)] font-medium tracking-[-.01em]";

export default function Section({ id, title, subtitle, children }) {
  const [ref, inView, reveal] = useInView();
  return (
    <section className="pt-[clamp(40px,6vw,72px)]" id={id} ref={ref}>
      {title && <h2 className={`${HEADING} mb-1.5 ${reveal}`}>{title}</h2>}
      {subtitle && (
        <p className={`text-[13px] text-soft mb-[22px] ${reveal}`} style={{ animationDelay: "60ms" }}>
          {subtitle}
        </p>
      )}
      {typeof children === "function" ? children(inView, reveal) : children}
    </section>
  );
}
