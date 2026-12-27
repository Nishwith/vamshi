import { useState, useEffect } from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import { Play, LayoutGrid } from "lucide-react";
import { frame, episode, type Production } from "./productions";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./opening.css";
import Signal from "./Signal";

function Broadcast() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(false);
  const tilt = useSpring(0, { mass: 0.85, stiffness: 65, damping: 16 });
  return (
    <motion.figure
      className="rmBroadcast"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const bounds = e.currentTarget.getBoundingClientRect();
        tilt.set(((e.clientX - bounds.x) / bounds.width - 0.5) * 6);
      }}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setActive(true);
      }}
      onPointerDown={() => setActive(true)}
      onPointerUp={(e) => {
        if (e.pointerType !== "mouse") setActive(false);
      }}
      onPointerCancel={() => {
        setActive(false);
        tilt.set(0);
      }}
      onPointerLeave={() => {
        setActive(false);
        tilt.set(0);
      }}
      initial={reduce ? false : { opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, ease: [0.2, 0.75, 0.2, 1] }}
    >
      <Signal active={active} />
      <motion.img
        src="/productions/raw-microphone.png"
        alt="Red studio microphone with a RAW badge"
        fetchPriority="high"
        draggable={false}
        style={{ rotate: reduce ? 0 : tilt }}
      />
    </motion.figure>
  );
}
export function Stage() {
  const reduce = useReducedMotion();
  return (
    <section className="rmOpening">
      <div className="rmInner rmMast">
        <div className="rmLead">
          <div className="rmMeta">
            <i />
            Hyderabad, India
          </div>
          <h1>
            {["Made in", "Telugu."].map((line, i) => (
              <span key={line}>
                <motion.span
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{
                    delay: 0.12 * i,
                    duration: 0.85,
                    ease: [0.18, 0.85, 0.18, 1],
                  }}
                >
                  {line}{" "}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>
        <Broadcast />
        <motion.div
          className="rmPitch"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32, duration: 0.55 }}
        >
          <p>
            Explore Telugu interviews, music sessions and live shows from the
            Raw Talks team.
          </p>
          <div>
            <a className="btn" href="#Work">
              <LayoutGrid size={17} strokeWidth={2.3} />
              Explore our work
            </a>
            <a className="rmText" href="#Team">
              Meet the team
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
export function Notes({
  show,
  initial,
}: {
  show: Production;
  initial: number;
}) {
  const [current, set] = useState(initial);
  const count = show.frames.length;
  useEffect(() => {
    function arrows(e: KeyboardEvent) {
      if (
        (e.key !== "ArrowLeft" && e.key !== "ArrowRight") ||
        e.altKey ||
        e.metaKey ||
        e.ctrlKey
      )
        return;
      e.preventDefault();
      set((i) => (i + count + (e.key === "ArrowRight" ? 1 : -1)) % count);
    }
    window.addEventListener("keydown", arrows);
    return () => window.removeEventListener("keydown", arrows);
  }, [count]);
  return (
    <div className="rmNotes">
      <div className="rmGallery">
        <motion.div
          className="rmSlides"
          aria-live="polite"
          onPanEnd={(_, info) => {
            if (
              Math.abs(info.offset.x) > 38 &&
              Math.abs(info.offset.x) > Math.abs(info.offset.y)
            )
              set((i) => (i + count - Math.sign(info.offset.x)) % count);
          }}
        >
          {show.frames.map((n, i) => (
            <img
              key={n}
              draggable={false}
              aria-hidden={current !== i}
              src={frame(show, i)}
              alt={show.name + " production still " + (i + 1)}
            />
          ))}
        </motion.div>
        <div className="rmStillSwitch">
          {show.frames.map((n, i) => (
            <button key={n} aria-pressed={current === i} onClick={() => set(i)}>
              Still 0{i + 1}
            </button>
          ))}
        </div>
      </div>
      <div className="rmMeta">
        {show.type} / {show.duration}
      </div>
      <h2>{show.name}</h2>
      <p>{show.copy}</p>
      {show.partner && (
        <div className="rmPlacement">
          <strong>{show.partner}</strong>
          <p>{show.placement}</p>
        </div>
      )}
      <a className="btn" href={episode(show)} target="_blank" rel="noreferrer">
        <Play size={15} fill="currentColor" /> Watch on YouTube
      </a>
    </div>
  );
}
