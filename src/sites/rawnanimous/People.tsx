import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";
import "./people.css";
import { watch } from "../../data/episodes";
import { Reveal } from "../../components/Motion";
export const teamVideo = (t = 0) => watch("6Ec8fktXciY", t);
const agency = [
  ["Vamshi Kurapati", "Founder & host", "thevamshikurapati"],
  ["Aishwarya Chityala", "Business management", "aishwarya-chityala"],
  ["Vaishnavi Anumula", "Business development", "vaishnavianumula"],
  ["Lakshith Patel", "Advertising & video", "lakshith-patel-21311019b"],
  ["Anuj Gaddam", "Video editing", "anujgaddam"],
  ["Harsha Vardhan Santhapuri", "Video editing", "harshaedit"],
  ["Shiva Raj Kadham", "Video editing", "shiva-raj-kadham93"],
  ["Praveen Kumar", "Post-production", "myselfpraveen-kumar"],
];
const show = [
  ["HemaMadhuri Tanneeru", "Raw Talks with VK", "hemamadhuri-tanneeru"],
  [
    "Vamshi Krishna Kashaboina",
    "Raw Talks with VK",
    "vamshi-krishna-kashaboina-178388431",
  ],
  ["Sai Maharvi", "Raw Talks with VK", "sai-maharvi-15b7ba2b4"],
];

const scenes = [
  { title: "The team portrait", time: 455, sheet: 10, position: "50% 0%" },
  {
    title: "One million subscribers",
    time: 350,
    sheet: 7,
    position: "50% 100%",
  },
  {
    title: "Celebrating in the office",
    time: 380,
    sheet: 8,
    position: "50% 50%",
  },
  { title: "Inside the edit room", time: 435, sheet: 9, position: "0% 100%" },
];
function Archive() {
  const [active, set] = useState(0);
  const [direction, orient] = useState(0);
  const reduce = useReducedMotion();
  const advance = (step: number) => {
    orient(Math.sign(step));
    set((i) => (i + scenes.length + step) % scenes.length);
  };
  const current = scenes[active];
  return (
    <div
      className="rmArchive"
      role="region"
      aria-label="Team film chapters"
      aria-roledescription="carousel"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          advance(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <motion.div
        className="rmPrintStack"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.22}
        dragSnapToOrigin
        dragMomentum={false}
        dragTransition={{ bounceStiffness: 420, bounceDamping: 34 }}
        onDragEnd={(_, info) => {
          if (Math.abs(info.offset.x) > 40) advance(-Math.sign(info.offset.x));
        }}
      >
        <AnimatePresence initial={false} custom={direction}>
          {scenes.map((scene, i) => {
            const depth = (i - active + scenes.length) % scenes.length;
            return (
              <motion.div
                key={scene.time + (depth === 0 ? "-front" : "-stack")}
                exit="away"
                variants={{
                  away: (dir: number) =>
                    depth === 0 && !reduce
                      ? {
                          x: -dir * 75,
                          y: 8,
                          rotate: -dir * 10,
                          opacity: 0,
                          transition: { duration: 0.24, ease: "easeOut" },
                        }
                      : { opacity: 0, transition: { duration: 0 } },
                }}
                className="rmPrint"
                aria-hidden={depth !== 0}
                style={{ zIndex: scenes.length - depth }}
                initial={
                  depth || reduce || !direction
                    ? false
                    : {
                        x: direction * 52,
                        rotate: direction * 11,
                        y: -16,
                        opacity: 0.35,
                        rotateX: 10,
                      }
                }
                animate={{
                  x: 0,
                  rotate: [-3, 5, -8, 0][depth],
                  y: [0, -9, 0, 8][depth],
                  scale: 1 - depth * 0.048,
                  opacity: depth === 3 ? 0 : 1,
                  rotateX: depth * 2,
                }}
                transition={
                  reduce
                    ? { duration: 0 }
                    : {
                        type: "spring",
                        stiffness: 150,
                        damping: 21,
                        opacity: { duration: 0.17 },
                      }
                }
              >
                <div className="rmStill">
                  <div
                    style={{
                      backgroundImage:
                        "url(/productions/team-" + scene.sheet + ".jpg)",
                      backgroundPosition: scene.position,
                    }}
                  />
                </div>
                <div className="rmInscription">
                  <span>{scene.title}</span>
                  <small>DEC 2024</small>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
      <div className="rmTransport">
        <button aria-label="Previous moment" onClick={() => advance(-1)}>
          <ChevronLeft />
        </button>
        <div className="rmStops">
          {scenes.map((scene, i) => (
            <button
              key={scene.time}
              aria-label={scene.title}
              aria-pressed={i === active}
              onClick={() => advance(i - active)}
            >
              <i />
            </button>
          ))}
        </div>
        <button aria-label="Next moment" onClick={() => advance(1)}>
          <ChevronRight />
        </button>
      </div>
      <a
        className="rmMoment"
        href={teamVideo(current.time)}
        target="_blank"
        rel="noreferrer"
        aria-live="polite"
      >
        <Play fill="currentColor" size={13} />
        Watch at {Math.floor(current.time / 60)}:
        {String(current.time % 60).padStart(2, "0")}
      </a>
    </div>
  );
}
const categories = ["All", "Studio", "Editing", "Raw Talks"];
const credits = [...agency, ...show].map(([name, role, slug], i) => ({
  name,
  role,
  slug,
  group: i >= agency.length ? 3 : i >= 4 ? 2 : 1,
}));
function Credits() {
  const [filter, set] = useState(0);
  const reduce = useReducedMotion();
  const visible = credits.filter(
    (person) => !filter || person.group === filter,
  );
  return (
    <div className="rmDirectory">
      <div role="group" className="rmFilters" aria-label="Filter credits">
        {categories.map((label, i) => (
          <button
            key={label}
            aria-pressed={filter === i}
            onClick={() => set(i)}
          >
            {filter === i && (
              <motion.span
                layoutId="crew-filter"
                transition={
                  reduce
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 330, damping: 31 }
                }
              />
            )}
            {label}
            <sup>
              {i
                ? credits.filter((person) => person.group === i).length
                : credits.length}
            </sup>
          </button>
        ))}
      </div>
      <motion.ul className="rmCredits" layoutScroll>
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map(({ name, role, slug }, i) => (
            <motion.li
              layout="position"
              key={slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: reduce ? 0 : 0.26,
                delay: reduce ? 0 : i * 0.018,
              }}
            >
              <a
                href={"https://www.linkedin.com/in/" + slug + "/"}
                target="_blank"
                rel="noreferrer"
                aria-label={name + ", " + role + " on LinkedIn"}
              >
                <b>{name}</b>
                <span>{role}</span>
                <i aria-hidden>in</i>
              </a>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
export function People() {
  return (
    <section id="Team" className="rmInner rmPeople">
      <div className="rmRule rmMeta">
        Team<span>Hyderabad, India</span>
      </div>
      <Reveal className="rmCrewTitle">
        <h2>
          The <em>crew.</em>
        </h2>
        <a href={teamVideo()} target="_blank" rel="noreferrer">
          <i>
            <Play size={15} fill="currentColor" />
          </i>
          Watch the team film <small>08:05</small>
        </a>
      </Reveal>
      <div className="rmRoster">
        <Archive />
        <Credits />
      </div>
    </section>
  );
}
