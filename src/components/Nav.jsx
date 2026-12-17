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
    <nav className="sticky top-3 z-20 px-[clamp(14px,3.5vw,40px)] pointer-events-none">
      <div className="nav-pill pointer-events-auto max-w-[980px] mx-auto rounded-full pl-3 sm:pl-5 pr-2 py-2 flex items-center justify-between gap-3">
        <a className="hidden sm:inline-flex items-center gap-[9px] font-display font-semibold text-base flex-none" href="#top" onClick={go("top")} aria-label="맨 위로">
          <span className="w-[11px] h-[11px] rounded-full bg-[radial-gradient(circle_at_38%_32%,#F2D488,#CE9838)] shadow-[0_1px_3px_rgba(150,110,30,.5)]" />
          <span className="hidden sm:inline">portfolio</span>
        </a>
        <div className="flex items-center gap-0.5 sm:gap-1 text-[12px] sm:text-[13.5px] text-soft min-w-0 overflow-x-auto [scrollbar-width:none]">
          {DATA.sections.map(({ id, label }) => (
            <a
              key={id}
              className={
                "nav-link rounded-full px-[7px] sm:px-3.5 py-1.5 whitespace-nowrap transition-colors motion-reduce:transition-none hover:text-ink " +
                (active === id ? "nav-link-on text-gold-deep font-medium" : "")
              }
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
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
