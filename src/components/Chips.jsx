const CHIP =
  "inline-flex items-center justify-center px-[15px] py-[7px] rounded-full text-[13px] text-chip-ink bg-[linear-gradient(160deg,#F8F3EA,#EDE6D6)] shadow-[0_2px_4px_rgba(176,160,120,.4),inset_0_1px_1px_rgba(255,255,255,.85),inset_0_-2px_3px_rgba(176,160,120,.26)]" +
  " transition-[transform,box-shadow] duration-200 hover:-translate-y-[3px] hover:shadow-[0_5px_11px_rgba(214,161,67,.42),inset_0_1px_1px_rgba(255,255,255,.85),inset_0_-2px_3px_rgba(176,160,120,.26)] active:translate-y-0 active:scale-[.93] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100";

export default function Chips({ items, className = "", pop, popDelay = 0 }) {
  const popping = pop !== undefined;
  return (
    <div className={`flex flex-wrap gap-2.5 ${className}`}>
      {items.map((t, i) => (
        <span
          key={t}
          className={CHIP + (popping ? ` chip-pop${pop ? " chip-pop-in" : ""}` : "")}
          style={popping ? { animationDelay: `${popDelay + i * 45}ms` } : undefined}
        >
          {t}
        </span>
      ))}
    </div>
  );
}
