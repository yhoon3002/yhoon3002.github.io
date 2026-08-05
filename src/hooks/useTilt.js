import { useRef } from "react";
import usePrefersReducedMotion from "./usePrefersReducedMotion";

const MAX_DEG = 5;

export default function useTilt() {
  const ref = useRef(null);
  const rect = useRef(null);
  const pressed = useRef(false);
  const reduced = usePrefersReducedMotion();

  const apply = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = (rect.current ??= el.getBoundingClientRect());
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform =
      `perspective(700px) rotateX(${(-py * MAX_DEG).toFixed(2)}deg)` +
      ` rotateY(${(px * MAX_DEG).toFixed(2)}deg) translateY(-4px)` +
      (pressed.current ? " scale(.97)" : "");
  };

  const clear = () => {
    pressed.current = false;
    rect.current = null;
    if (ref.current) ref.current.style.transform = "";
  };

  const guard = (fn) => (e) => {
    if (reduced || e.pointerType !== "mouse") return;
    fn(e);
  };

  const handlers = {
    onPointerEnter: guard((e) => {
      rect.current = e.currentTarget.getBoundingClientRect();
    }),
    onPointerMove: guard(apply),
    onPointerDown: guard((e) => { pressed.current = true; apply(e); }),
    onPointerUp: guard((e) => { pressed.current = false; apply(e); }),
    onPointerLeave: guard(clear),
  };

  return { ref, handlers };
}
