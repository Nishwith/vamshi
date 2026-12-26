import { useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

// Each stop has a reading interval. Ordinary page scrolling works in both directions.
export function useChapters(count: number) {
  const ref = useRef<HTMLElement>(null);
  const [index, select] = useState(0);
  const reduce = useReducedMotion();
  function geometry() {
    const root = ref.current!;
    const panel = root.firstElementChild as HTMLElement;
    const top = parseFloat(getComputedStyle(panel).top);
    const travel = root.offsetHeight - panel.offsetHeight;
    return {
      distance: top - root.getBoundingClientRect().top,
      step: travel / (count - 1),
    };
  }
  useLayoutEffect(() => {
    if (reduce) return;
    const root = ref.current!;
    const panel = root.firstElementChild as HTMLElement;
    function sync() {
      const { distance, step } = geometry();
      if (step > 0)
        select(Math.min(count - 1, Math.max(0, Math.round(distance / step))));
    }
    const observer = new ResizeObserver(() => {
      panel.style.setProperty("--panel-height", panel.offsetHeight + "px");
      sync();
    });
    observer.observe(panel);
    observer.observe(root);
    window.addEventListener("scroll", sync, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", sync);
    };
  }, [count, reduce]);
  function set(next: number) {
    if (reduce) {
      select(next);
      return;
    }
    const { distance, step } = geometry();
    window.scrollBy({ top: next * step - distance, behavior: "instant" });
    select(next);
  }
  return { ref, index, set, reduce };
}
