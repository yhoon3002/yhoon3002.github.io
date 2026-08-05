import { useEffect, useState } from "react";

let nextId = 0;

export default function ClayDents() {
  const [marks, setMarks] = useState([]);

  useEffect(() => {
    let last = null;
    const STEP = 18;

    const add = (entries) => setMarks((m) => [...m, ...entries]);
    const isDark = (t) => !!t.closest?.('[data-dent="dark"]');

    const press = (e) => {
      if (e.button !== 0) return;
      add([{ id: nextId++, x: e.pageX, y: e.pageY, dark: isDark(e.target), smear: false }]);
      if (e.pointerType === "mouse") last = { x: e.pageX, y: e.pageY };
    };
    const move = (e) => {
      if (!last || e.pointerType !== "mouse" || !(e.buttons & 1)) return;
      const dx = e.pageX - last.x;
      const dy = e.pageY - last.y;
      const dist = Math.hypot(dx, dy);
      if (dist < STEP) return;
      const dark = isDark(e.target);
      const n = Math.floor(dist / STEP);
      add(
        Array.from({ length: n }, (_, i) => ({
          id: nextId++,
          x: last.x + (dx * (i + 1)) / n,
          y: last.y + (dy * (i + 1)) / n,
          dark,
          smear: true,
        }))
      );
      last = { x: e.pageX, y: e.pageY };
    };
    const lift = () => {
      last = null;
    };

    document.addEventListener("pointerdown", press);
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerup", lift);
    document.addEventListener("pointercancel", lift);
    return () => {
      document.removeEventListener("pointerdown", press);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", lift);
      document.removeEventListener("pointercancel", lift);
    };
  }, []);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none" aria-hidden="true">
      {marks.map((d) => (
        <span
          key={d.id}
          className={`clay-dent ${d.smear ? "clay-smear " : ""}${d.dark ? "clay-dent--dark" : "clay-dent--light"}`}
          style={{ left: d.x, top: d.y }}
          onAnimationEnd={() => setMarks((ms) => ms.filter((x) => x.id !== d.id))}
        />
      ))}
    </div>
  );
}
