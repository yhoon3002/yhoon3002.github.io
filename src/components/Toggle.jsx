export default function Toggle({ on, label, onToggle }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onToggle}
      className={
        "relative w-[42px] h-6 rounded-full flex-none cursor-pointer squish " +
        (on
          ? "bg-[linear-gradient(160deg,#EACF87,#D6A143)] shadow-[inset_1px_1px_3px_rgba(150,110,30,.4)]"
          : "bg-[linear-gradient(160deg,#E7DFCF,#F3F0E8)] shadow-[inset_2px_2px_4px_rgba(160,140,100,.5),inset_-2px_-2px_4px_rgba(255,255,255,.85)]")
      }
    >
      <span
        className={
          "absolute top-[3px] w-[18px] h-[18px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,.22)] transition-[left] duration-200 motion-reduce:transition-none " +
          (on ? "left-[21px]" : "left-[3px]")
        }
      />
    </button>
  );
}
