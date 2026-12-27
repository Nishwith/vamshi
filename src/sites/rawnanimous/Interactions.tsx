import { useEffect, useState, type ComponentProps } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { Modal } from "../../components/shared";
import { frame, type Production } from "./productions";

export type Selection = { show: Production; still: number };
const ease = [0.2, 0.78, 0.18, 1] as const;

export function Project({
  show,
  index,
  inspect,
}: {
  show: Production;
  index: number;
  inspect: (item: Selection) => void;
}) {
  const reduce = useReducedMotion();
  const [preview, showPreview] = useState(false);
  return (
    <motion.button
      className="rmTile"
      aria-haspopup="dialog"
      initial={reduce ? false : "waiting"}
      whileInView="visible"
      onFocus={(e) => {
        if (e.currentTarget.matches(":focus-visible")) showPreview(false);
      }}
      viewport={{ once: true, amount: 0.06 }}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") showPreview(true);
      }}
      onPointerLeave={() => showPreview(false)}
      onClick={(e) => {
        inspect({ show, still: preview && e.detail > 0 ? 1 : 0 });
        showPreview(false);
      }}
      data-preview={preview}
    >
      <motion.span
        className="rmPhoto"
        variants={{
          waiting: { clipPath: "inset(0 0 100% 0)" },
          visible: { clipPath: "inset(0 0 0% 0)" },
        }}
        transition={{ duration: 0.7, delay: (index % 2) * 0.085, ease }}
      >
        <img src={frame(show, 1)} loading="lazy" alt="" />
        <img src={frame(show)} loading="lazy" alt="" />
        <span className="rmRuntime">{show.duration}</span>
      </motion.span>
      <motion.span
        className="rmTitle"
        variants={{
          waiting: { opacity: 0, y: 10 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ ease, duration: 0.45, delay: 0.17 }}
      >
        {show.name}
        <Plus aria-hidden />
      </motion.span>
      <span>
        {show.credit} &nbsp; / &nbsp; {show.type}
      </span>
    </motion.button>
  );
}

// Leave the native dialog in the top layer until its exit has finished.
export function AgencyModal({ close, ...props }: ComponentProps<typeof Modal>) {
  const reduced = useReducedMotion();
  const [closing, setClosing] = useState(false);
  useEffect(() => {
    if (!closing) return;
    const fallback = window.setTimeout(close, 350);
    return () => window.clearTimeout(fallback);
  }, [closing, close]);
  return (
    <div
      className="rmOverlay"
      data-closing={closing}
      onKeyDownCapture={(e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          if (reduced) close();
          else setClosing(true);
        }
      }}
      onAnimationEnd={(e) => {
        if (
          closing &&
          e.animationName === "rmOut" &&
          e.target instanceof HTMLDialogElement
        )
          close();
      }}
    >
      <Modal {...props} close={() => (reduced ? close() : setClosing(true))} />
    </div>
  );
}
