import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
let mql;
const getMql = () => (mql ??= window.matchMedia(QUERY));

const subscribe = (onChange) => {
  getMql().addEventListener("change", onChange);
  return () => getMql().removeEventListener("change", onChange);
};

export default function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, () => getMql().matches);
}
