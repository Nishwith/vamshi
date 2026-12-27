import { ServiceArt } from "./ServiceArt";
const benefits = [
  [
    "One point of contact",
    "Bring your questions about paperwork, design and marketing to the same person.",
  ],
  [
    "Support from day one",
    "Start with company registration, then bring the same team back to build your website or launch a campaign.",
  ],
  [
    "Specialists working together",
    "Legal, creative and marketing teams work from a shared brief, so each team knows what the others are building.",
  ],
  [
    "A plan before production",
    "Your goals and audience guide which channels to use and what to build first.",
  ],
  [
    "Campaigns you can measure",
    "Track enquiries and conversions from Google and Meta ads to see what turns interest into action.",
  ],
];
const process = [
  [
    "Consultation",
    "What are you building?",
    "Tell us where your business stands today, who you want to reach and what you need help with.",
  ],
  [
    "Strategy",
    "What comes first?",
    "We put your priorities in order, from registration and brand identity to the channels you’ll use to find customers.",
  ],
  [
    "Execution",
    "What goes live?",
    "The team brings the plan to life through design, website development and marketing campaigns.",
  ],
  [
    "Growth",
    "What’s working?",
    "We review campaign performance and use the results to decide where to focus your next round of advertising.",
  ],
];
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { services } from "../../data/business";

const ease = [0.2, 0.8, 0.2, 1] as const;
const change = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.46, ease },
};

// The sticky scene only reads scroll position. Native wheel, touch and keyboard
// scrolling all keep their normal momentum, including when reversing direction.
function useSequence(count: number, reduced: boolean) {
  const root = useRef<HTMLElement>(null);

  const [active, select] = useState(0);
  const progress = useMotionValue(0);
  const smoothed = useSpring(progress, { stiffness: 134, damping: 24 });

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || reduced) return;
    const pin = el.firstElementChild as HTMLElement;
    let pending = 0,
      visible = true,
      previous = -1;
    function update() {
      pending = 0;
      if (!el || !visible) return;
      const distance = el.offsetHeight - pin.offsetHeight;
      const fraction = Math.max(
        0,
        Math.min(1, -el.getBoundingClientRect().top / Math.max(1, distance)),
      );
      progress.set(fraction);
      const index = Math.round(fraction * (count - 1));
      if (index !== previous) {
        previous = index;
        select(index);
      }
    }
    function queue() {
      if (visible && !pending) pending = requestAnimationFrame(update);
    }
    const observer = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      queue();
    });
    observer.observe(el);
    const resize = new ResizeObserver(queue);
    resize.observe(pin);
    resize.observe(el);
    window.addEventListener("scroll", queue, { passive: true });
    update();
    return () => {
      cancelAnimationFrame(pending);
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener("scroll", queue);
    };
  }, [count, reduced, progress]);
  function go(i: number) {
    const el = root.current;
    if (!el) return;
    const pin = el.firstElementChild as HTMLElement;
    window.scrollTo({
      top:
        window.scrollY +
        el.getBoundingClientRect().top +
        ((el.offsetHeight - pin.offsetHeight) * i) / (count - 1),
      behavior: "smooth",
    });
  }
  return {
    root,
    active: Math.min(active, count - 1),
    go,

    smoothed,
    count,
  };
}
type Scene = ReturnType<typeof useSequence>;
function SceneFrame({
  scene,
  id,
  children,
}: {
  scene: Scene;
  id: string;
  children: ReactNode;
}) {
  return (
    <section
      ref={scene.root}
      id={id}
      className="swScene"
      style={{ height: 100 + (scene.count - 1) * 38 + "svh" }}
    >
      <div className="swPin">
        <div className="wrap">{children}</div>
      </div>
    </section>
  );
}
type Props = {
  stages: string[];
  stage: number;
  filter: (i: number) => void;
  choose: (i: number) => void;
};
export function Sequences({ stages, stage, filter, choose }: Props) {
  const items = services
    .map(([name, desc, groups], i) => ({ name, desc, groups, i }))
    .filter((s) => stage === -1 || s.groups.includes(stage));
  const [simple, reduce] = useState(false);
  const s = useSequence(items.length, simple),
    w = useSequence(benefits.length, simple),
    p = useSequence(process.length, simple);
  const current = items[s.active];

  useLayoutEffect(() => {
    const query = matchMedia(
      "(prefers-reduced-motion:reduce), (max-height:565px), (max-width:359px) and (max-height:680px)",
    );
    const update = () => reduce(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const filters = (
    <div className="router">
      {[...stages, "All services"].map((label, i) => {
        const value = i === stages.length ? -1 : i;
        return (
          <button
            key={label}
            aria-pressed={value === stage}
            onClick={() => {
              if (!simple) s.go(0);
              filter(value);
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
  function discuss(i: number) {
    return (
      <a className="swDiscuss" href="#Consult" onClick={() => choose(i)}>
        Discuss this service
      </a>
    );
  }
  if (simple)
    return (
      <>
        {[
          {
            id: "Services",
            title: "Our services",
            entries: items.map((x) => [x.name, x.desc]),
          },
          { id: "WhySwio", title: "Why choose Swio?", entries: benefits },
          {
            id: "Process",
            title: "Our process",
            entries: process.map(([name, q, body]) => [name, q + " " + body]),
          },
        ].map(({ id, title, entries }) => (
          <section className="swReading" key={id} id={id}>
            <div className="wrap swBlock">
              <h2>{title}</h2>
              {id === "Services" && filters}
              {entries.map(([name, body], i) => (
                <article key={name}>
                  <small>0{i + 1}</small>
                  <div>
                    <h3>{name}</h3>
                    <p>{body}</p>
                    {id === "Services" && discuss(items[i].i)}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </>
    );
  return (
    <>
      <SceneFrame scene={s} id="Services">
        <div className="swCatalog">
          <div>
            <div className="swLabel">Our services</div>
            <h2>
              What we <em>do.</em>
            </h2>
            {filters}
            <div className="services">
              {items.map(({ i, name }, j) => (
                <button
                  key={name}
                  aria-label={name}
                  aria-pressed={j === s.active}
                  onClick={() => s.go(j)}
                >
                  <small>0{i + 1}</small>
                  <span>{name}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="swExhibit">
            <ServiceArt index={current.i} />
            <motion.div {...change} key={current.name}>
              <h3>{current.name}</h3>
              <p>{current.desc}</p>
              {discuss(current.i)}
            </motion.div>
          </div>
        </div>
      </SceneFrame>
      <SceneFrame scene={w} id="WhySwio">
        <div className="swBenefitHead">
          <div className="swLabel">The Swio advantage</div>
          <h2>
            Why choose <em>Swio?</em>
          </h2>
        </div>
        <div className="swFan">
          {benefits.map(([name, body], i) => {
            const d = i - w.active;
            return (
              <motion.button
                key={name}
                tabIndex={-1}
                aria-hidden={d !== 0}
                aria-pressed={d === 0}
                aria-label={name}
                onClick={() => w.go(i)}
                initial={false}
                animate={{
                  x: d * 89 + "%",
                  rotate: d * 5,
                  y: Math.abs(d) * 24,
                  scale: d === 0 ? 1 : 0.93,
                  opacity: Math.abs(d) > 1 ? 0 : 1,
                }}
                style={{ zIndex: 5 - Math.abs(d) }}
                transition={{ duration: 0.65, ease }}
              >
                <small>0{i + 1} / 05</small>
                <svg viewBox="0 0 200 200" aria-hidden>
                  {Array.from({ length: 22 }, (_, j) => (
                    <ellipse
                      key={j}
                      cx="100"
                      cy="100"
                      rx={26 + 5 * i}
                      ry="96"
                      transform={"rotate(" + (j * 8 + i * 20) + " 100 100)"}
                    />
                  ))}
                </svg>
                <strong>{name}</strong>
                <span>{body}</span>
              </motion.button>
            );
          })}
        </div>
        <div className="swStops">
          {benefits.map(([name], i) => (
            <button
              key={name}
              aria-label={name}
              aria-pressed={i === w.active}
              onClick={() => w.go(i)}
            />
          ))}
        </div>
      </SceneFrame>
      <SceneFrame scene={p} id="Process">
        <div className="swLabel">Our process</div>
        <div className="swMethod">
          <div className="swDial" aria-hidden>
            <svg viewBox="0 0 300 300">
              <circle cx="150" cy="150" r="146" stroke="#ffffff30" />
              <g transform="rotate(-90 150 150)">
                <motion.circle
                  cx="150"
                  cy="150"
                  r="146"
                  stroke="#ff5449"
                  strokeWidth="3"
                  style={{ pathLength: p.smoothed }}
                />
              </g>
              {Array.from({ length: 72 }, (_, i) => (
                <path
                  key={i}
                  d={i % 6 ? "M150 14v5" : "M150 14v15"}
                  stroke="#ffffff75"
                  transform={"rotate(" + i * 5 + " 150 150)"}
                />
              ))}
            </svg>
            <motion.b key={p.active} {...change}>
              0{p.active + 1}
            </motion.b>
          </div>
          <motion.div key={p.active} {...change}>
            <small>{process[p.active][0]}</small>
            <h2>{process[p.active][1]}</h2>
            <p>{process[p.active][2]}</p>
          </motion.div>
        </div>
        <div className="track">
          {process.map(([title], i) => (
            <button
              key={title}
              aria-pressed={p.active === i}
              onClick={() => p.go(i)}
            >
              {title}
            </button>
          ))}
        </div>
      </SceneFrame>
    </>
  );
}
