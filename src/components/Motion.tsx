import { motion, useReducedMotion, animate, useInView } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";
export const timing = { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const };
export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px 40px 0px" }}
      transition={timing}
    >
      {children}
    </motion.div>
  );
}
export function Count({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null),
    visible = useInView(ref, { once: true }),
    reduce = useReducedMotion();
  useEffect(() => {
    if (!visible || reduce) return;
    const n = parseFloat(value),
      suffix = value.replace(/^[\d.]+/, "");
    const control = animate(0, n, {
      ...timing,
      onUpdate: (v) => {
        if (ref.current)
          ref.current.textContent =
            v.toFixed(String(n).split(".")[1]?.length || 0) + suffix;
      },
    });
    return () => control.stop();
  }, [value, reduce, visible]);
  return <span ref={ref}>{value}</span>;
}
export function Rail({ items }: { items: string[] }) {
  return (
    <div className="rail">
      {[0, 1].map((i) => (
        <div key={i} aria-hidden={!!i}>
          {items.map((name) => (
            <b key={name}>{name}</b>
          ))}
        </div>
      ))}
    </div>
  );
}
export function Tabs({
  items,
  active,
  choose,
  id,
}: {
  items: string[];
  active: number;
  choose: (i: number) => void;
  id: string;
}) {
  return (
    <div className="tabs">
      {items.map((t, i) => (
        <button key={t} aria-pressed={i === active} onClick={() => choose(i)}>
          {i === active && <motion.span layoutId={id} transition={timing} />}
          {t}
        </button>
      ))}
    </div>
  );
}
