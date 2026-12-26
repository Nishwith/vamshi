import { Wordmark } from "./Wordmark";
import { useState, useRef, type CSSProperties } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import { youtube, spotify, apple } from "../../data/episodes";
import { timing, Reveal } from "../../components/Motion";
import { Platforms } from "./Discovery";

const portraits = [
  ["KTR", "K.T. Rama Rao"],
  ["PRIYAMANI", "Priyamani"],
  ["RANA", "Rana Daggubati"],
  ["tharun-bhascker", "Tharun Bhascker"],
];
export function AboutRaw() {
  return (
    <section id="About" className="wrap section rawAbout">
      <div className="guestFan">
        {portraits.map(([file, name], i) => (
          <motion.img
            key={file}
            alt={name}
            src={"/community/" + file + ".webp"}
            initial={{ opacity: 0, y: 40, rotate: 0, x: "0%" }}
            whileInView={{
              opacity: 1,
              y: i === 1 || i === 2 ? -14 : 12,
              rotate: (i - 1.5) * 11,
              x: (i - 1.5) * 49 + "%",
            }}
            viewport={{ once: true }}
            transition={{ ...timing, delay: i * 0.085 }}
          />
        ))}
      </div>
      <Reveal>
        <h2>
          What is <span>Raw Talks?</span>
        </h2>
        <p>
          Vamshi Kurapati sits down with founders, doctors, artists and athletes
          for long conversations in Telugu. What did it take to build a company?
          What happens behind the camera? What changes after a career setback?
        </p>
        <p>
          We’re building a stronger Telugu community by connecting people
          through the insights our guests share.
        </p>
      </Reveal>
    </section>
  );
}

const channels = [
  {
    title: "YouTube",
    id: "youtube",
    url: youtube,
    action: "Watch on YouTube",
    color: "#ff353e",
    copy: "Watch the full studio conversations, catch a short clip or explore the guest playlists.",
  },
  {
    title: "Spotify",
    id: "spotify",
    url: spotify,
    action: "Listen on Spotify",
    color: "#1ed760",
    copy: "Take the conversation with you. Follow Raw Talks and queue up an interview for your commute.",
  },
  {
    title: "Apple Podcasts",
    id: "apple",
    url: apple,
    action: "Open Apple Podcasts",
    color: "#c77bff",
    copy: "Follow the show, save episodes to your library and pick up where you left off.",
  },
];
const stops = [0.29, 0.58, 0.87];
function Channel({
  i,
  progress,
  active,
  still,
}: {
  i: number;
  progress: MotionValue<number>;
  active: boolean;
  still: boolean;
}) {
  const { title, id, url, action, color, copy } = channels[i];
  const start = stops[i];
  const opacity = useTransform(
    progress,
    [start - 0.2, start - 0.05, start + 0.09, Math.min(1, start + 0.24)],
    [0, 1, 1, i === 2 ? 1 : 0],
  );
  const detailOpacity = useTransform(
    progress,
    [start - 0.145, start - 0.075, start + 0.105, Math.min(1, start + 0.145)],
    [0, 1, 1, i === 2 ? 1 : 0],
  );
  const y = useTransform(
    progress,
    [start - 0.2, start, Math.min(1, start + 0.24)],
    [54, 0, -36],
  );
  const zoom = useTransform(
    progress,
    [start - 0.2, start, Math.min(1, start + 0.23)],
    [0.91, 1, 1.035],
  );
  return (
    <motion.div
      className={"platformScene " + id}
      aria-hidden={!active}
      inert={!active}
      style={{
        ...({ "--channel": color } as CSSProperties),
        opacity: still ? 1 : opacity,
      }}
    >
      <div
        className="sceneBackdrop"
        style={{ backgroundImage: "url(/community/" + id + ".jpg)" }}
      />
      <div className="sceneInner wrap">
        <motion.div
          style={{ y: still ? 0 : y, opacity: still ? 1 : detailOpacity }}
          className="sceneCopy"
        >
          <div className="kicker">Our presence / 0{i + 1}</div>
          <h2>{title}</h2>
          <p>{copy}</p>
          <a href={url} target="_blank" rel="noreferrer" className="btn">
            {action}
          </a>
        </motion.div>
        <motion.a
          className="screenPreview"
          style={{ scale: still ? 1 : zoom }}
          href={url}
          target="_blank"
          rel="noreferrer"
          aria-label={"Visit Raw Talks on " + title}
        >
          <picture>
            {id !== "spotify" && (
              <source
                media="(max-width: 740px) and (orientation: portrait)"
                srcSet={"/community/" + id + "-small.jpg"}
              />
            )}
            <img
              src={"/community/" + id + ".jpg"}
              alt={"Raw Talks on " + title}
            />
          </picture>
        </motion.a>
      </div>
    </motion.div>
  );
}
export function Presence() {
  const ref = useRef<HTMLElement>(null),
    still = !!useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const [current, set] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) =>
    set(v < 0.435 ? 0 : v < 0.725 ? 1 : 2),
  );
  function jump(i: number) {
    const box = ref.current!.getBoundingClientRect();
    window.scrollTo({
      top:
        window.scrollY + box.top - window.innerHeight + box.height * stops[i],
      behavior: "smooth",
    });
  }
  return (
    <section
      ref={ref}
      id="Listen"
      aria-label="Our presence"
      className={"presence" + (still ? " stationary" : "")}
    >
      <div className="stagePin">
        {channels.map(({ id }, i) => (
          <Channel
            key={id}
            i={i}
            progress={scrollYProgress}
            active={still || i === current}
            still={still}
          />
        ))}
        {!still && (
          <nav className="sceneNav" aria-label="Choose a platform">
            {channels.map(({ title, id, color }, i) => (
              <button
                key={id}
                aria-pressed={current === i}
                onClick={() => jump(i)}
              >
                {current === i && (
                  <motion.span
                    layoutId="channelIndicator"
                    transition={timing}
                    style={{ backgroundColor: color }}
                  />
                )}
                {title}
              </button>
            ))}
          </nav>
        )}
      </div>
    </section>
  );
}
export function RawFooter({ replay }: { replay: () => void }) {
  return (
    <footer className="rawFoot">
      <div className="wrap">
        <div className="socials">
          <Wordmark />
          <Platforms />
        </div>
        <div className="linkRow">
          <button onClick={replay}>Replay intro</button>
          {[
            ["Email", "mailto:business@rawtalks.in"],
            ["Instagram", "https://www.instagram.com/rawtalkswithvk/"],
            ["LinkedIn", "https://www.linkedin.com/in/thevamshikurapati/"],
            [
              "WhatsApp",
              "https://api.whatsapp.com/send?phone=919666663616&text=Hi%20Vamshi%20Kurapati%2C%20I%20would%20like%20to%20connect%20with%20you%20!",
            ],
          ].map(([n, url]) => (
            <a href={url} key={n} target="_blank" rel="noreferrer">
              {n}
            </a>
          ))}
        </div>
        <div className="linkRow policyLinks">
          {[
            ["Terms and Conditions", "terms-and-conditions"],
            ["Privacy Policy", "privacy-policy"],
            ["Refund and Cancellation", "refund-and-cancellation"],
          ].map(([n, path]) => (
            <a
              href={"https://rawtalks.in/" + path + ".html"}
              key={path}
              target="_blank"
              rel="noreferrer"
            >
              {n}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
