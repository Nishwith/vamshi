import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

export default function Signal({ active }: { active: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const wake = useRef<(hover: boolean) => void>(() => {});
  useEffect(() => {
    const el = canvas.current!;
    const context = el.getContext("2d");
    if (!context) return;
    const ctx = context;
    let width = 0,
      height = 0,
      frame = 0,
      visible = false,
      hover = false;
    let previous = 0,
      phase = 0,
      energy = 0,
      age = 0;
    const bars = Array.from({ length: 119 }, (_, i) => {
      const t = (i - 59) / 59;
      const amp =
        Math.sin(14 * t + 1.4) * 0.55 +
        Math.sin(31 * t) * 0.3 +
        Math.sin(63 * t) * 0.15;
      return 0.01 + Math.abs(amp) * 0.97 * (1 - t * t);
    });
    function draw() {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = Math.max(1.35, width / 310);
      ctx.lineCap = "round";

      ctx.beginPath();
      bars.forEach((base, i) => {
        const x = (width * (i + 0.5)) / bars.length;
        const wave =
          Math.sin(phase - i * 0.23) * 0.38 +
          Math.sin(phase * 1.78 + i * 0.13) * 0.22;
        const h = Math.max(
          1,
          (base * height * (0.67 + energy * (0.21 + wave))) / 2,
        );
        ctx.moveTo(x, height / 2 - h);
        ctx.lineTo(x, height / 2 + h);
      });
      ctx.stroke();
    }
    // Keep a single oscillation phase. Only the envelope changes on entry and exit.
    function tick(now: number) {
      frame = 0;
      const delta = previous ? Math.min(0.05, (now - previous) / 1000) : 0.016;
      previous = now;
      age += delta;
      const goal = hover ? 1 : age < 1.65 ? 0.5 : 0;
      energy +=
        (goal - energy) *
        (1 - Math.exp(-delta / (goal > energy ? 0.23 : 0.39)));
      phase += delta * (2.1 + energy * 1.8);
      if (!goal && energy < 0.003) energy = 0;
      draw();
      if (energy || goal) queue();
    }
    function queue() {
      if (visible && !reduced && !frame) frame = requestAnimationFrame(tick);
    }
    wake.current = (value) => {
      hover = value;
      queue();
    };
    const resize = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = el.clientWidth;
      height = el.clientHeight;
      el.width = Math.round(width * dpr);
      el.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.strokeStyle = getComputedStyle(el).color;
      draw();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) queue();
      else {
        cancelAnimationFrame(frame);
        frame = previous = 0;
      }
    });
    resize.observe(el);
    observer.observe(el);
    return () => {
      resize.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [reduced]);
  useEffect(() => wake.current(active), [active, reduced]);
  return <canvas ref={canvas} className="rmSignal" aria-hidden="true" />;
}
