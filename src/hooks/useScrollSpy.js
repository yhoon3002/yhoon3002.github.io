import { useEffect, useState } from "react";

export default function useScrollSpy(ids, resetKey) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) {
      setActive(null);
      return;
    }
    let raf = 0;
    const pick = () => {
      raf = 0;
      const line = window.innerHeight * 0.35;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current = null;
      for (const el of els) {
        if (el.getBoundingClientRect().top <= line) current = el;
      }
      if (atEnd && current) current = els[els.length - 1];
      setActive(current ? current.id : null);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(pick);
    };
    pick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ids, resetKey]);

  return active;
}
