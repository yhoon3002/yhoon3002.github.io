import { DATA } from "../data/content";
import useScrollSpy from "../hooks/useScrollSpy";

const IDS = DATA.sections.map((s) => s.id);

export default function Nav({ resetKey, onNavigate }) {
  const active = useScrollSpy(IDS, resetKey);
  const go = (id) => (e) => {
    e.preventDefault();
    onNavigate(id);
  };
  return (
    <nav className="sticky top-0 z-20 backdrop-blur-[8px]">
      <div className="max-w-[1060px] mx-auto px-[clamp(14px,3.5vw,40px)] py-3.5 flex items-center justify-between">
        <a className="inline-flex items-center gap-[9px] font-display font-semibold text-base" href="#top" onClick={go("top")}>
          <span className="w-[11px] h-[11px] rounded-full bg-gold" />portfolio
        </a>
        <div className="hidden sm:flex gap-6 text-[13.5px] text-soft">
          {DATA.sections.map(({ id, label }) => (
            <a
              key={id}
              className={
                "transition-colors motion-reduce:transition-none hover:text-ink " +
                (active === id ? "text-gold-deep font-medium" : "")
              }
              href={`#${id}`}
              onClick={go(id)}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
