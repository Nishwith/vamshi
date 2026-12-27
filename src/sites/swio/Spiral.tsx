import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
export function Spiral() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || reduced) return;
    let disposed = false,
      cleanup: (() => void) | undefined;
    import("./sculpture")
      .then(({ mount }) => {
        if (!disposed) cleanup = mount(canvas);
      })
      .catch(() => {
        canvas.style.opacity = "0";
      });
    return () => {
      disposed = true;
      cleanup?.();
      canvas.style.opacity = "0";
    };
  }, [reduced]);
  return (
    <div className="swArt" aria-hidden="true">
      <canvas ref={ref} width="720" height="640" />
    </div>
  );
}
