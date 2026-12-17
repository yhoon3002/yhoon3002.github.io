const CHIP =
  "inline-flex items-center justify-center px-4 py-2 rounded-full text-[13px] text-chip-ink bg-[linear-gradient(160deg,#FBF7F0,#ECE4D4)] shadow-[3px_4px_8px_rgba(150,128,90,.32),inset_2px_2px_3px_rgba(255,255,255,.9),inset_-2px_-3px_5px_rgba(170,144,100,.32)]" +
  " transition-[transform,box-shadow] duration-200 hover:-translate-y-[3px] active:translate-y-0 active:scale-[.93] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100";

const GOLD_HOVER =
  " hover:shadow-[0_6px_12px_rgba(214,161,67,.4),inset_2px_2px_3px_rgba(255,255,255,.9),inset_-2px_-3px_5px_rgba(170,144,100,.32)]";

export default function Chips({ items, className = "", pop, popDelay = 0, tone, main = [] }) {
  const popping = pop !== undefined;
  return (
    <div className={`flex flex-wrap gap-2.5 ${className}`} style={tone ? { "--tone": tone } : undefined}>
      {items.map((t, i) => (
        <span
          key={t}
          className={CHIP + (tone ? " chip-tone" : GOLD_HOVER) + (popping ? ` chip-pop${pop ? " chip-pop-in" : ""}` : "")}
          style={popping ? { animationDelay: `${popDelay + i * 45}ms` } : undefined}
        >
          {main.includes(t) && (
            <span className="w-[6px] h-[6px] rounded-full mr-1.5 flex-none" style={{ background: tone ?? "#D6A143" }} aria-hidden="true" />
          )}
          <span className={main.includes(t) ? "font-semibold text-ink" : undefined}>{t}</span>
          {main.includes(t) && <span className="sr-only"> (주력)</span>}
        </span>
      ))}
    </div>
  );
}
