import { useChapters } from "./useChapters";
import { motion, MotionConfig } from "framer-motion";
import { Form, email } from "../../components/shared";
import { journey } from "../../data/business";
import { timing } from "../../components/Motion";
import Hero, { Mark, Networks } from "./Hero";
import Stories from "./Stories";
import Tree from "./Tree";
import "@fontsource-variable/onest";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/noto-serif-telugu/telugu-600.css";
import "./founder.css";
import "./cover.css";
function Journey() {
  const { ref, index, set } = useChapters(journey.length);
  return (
    <section ref={ref} className="vkScroll" id="Journey">
      <div className="wrap vkSection vkPin">
        <h2>
          How it <em>started.</em>
        </h2>
        <div className="vkYears">
          {journey.map(([year], i) => (
            <button
              key={year}
              onClick={() => set(i)}
              aria-pressed={i === index}
            >
              {year.slice(0, 4)}
            </button>
          ))}
          <motion.i
            animate={{ scaleX: index / (journey.length - 1) }}
            transition={timing}
          />
        </div>
        <div className="vkWindow">
          <motion.div
            className="vkTrack"
            animate={{ x: -100 * index + "%" }}
            transition={{ duration: 0.44, ease: [0.25, 0.8, 0.22, 1] }}
          >
            <motion.div
              className="vkFilm"

              transition={timing}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              dragSnapToOrigin
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 35)
                  set(
                    Math.max(
                      0,
                      Math.min(
                        journey.length - 1,
                        index - Math.sign(info.offset.x),
                      ),
                    ),
                  );
              }}
            >
              {journey.map(([year, title, detail], i) => (
                <article key={year} aria-hidden={i !== index}>
                  <b>{year.slice(0, 4)}</b>
                  <div>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </div>
                </article>
              ))}
            </motion.div>
          </motion.div>
        </div>
        <div className="vkControls">
          <button disabled={!index} onClick={() => set(index - 1)}>
            Previous
          </button>
          <button
            disabled={index === journey.length - 1}
            onClick={() => set(index + 1)}
          >
            Next chapter
          </button>
        </div>
      </div>
    </section>
  );
}
export default function Founder() {
  return (
    <MotionConfig reducedMotion="user">
      <main id="home" className="founder" aria-label="Vamshi Kurapati">
        <header className="vkHeader">
          <div className="wrap">
            <a href="#home" aria-label="Vamshi Kurapati home">
              <Mark />
            </a>
            <nav aria-label="Vamshi Kurapati">
              <a href="#Channels">Socials</a>
              <a href="#Journey">Journey</a>
              <a href="#Ventures">Ventures</a>
            </nav>
            <a href="#Speaking" className="btn">
              Get in touch
            </a>
          </div>
        </header>
        <Hero />
        <Stories />
        <Journey />
        <Tree />
        <section id="Speaking">
          <div className="wrap vkSection vkContact">
            <div>
              <h2>
                Let’s <em>talk.</em>
              </h2>
              <p>
                Planning a campus talk, a founder meetup or a collaboration?
                Tell Vamshi’s team who it’s for, when it’s happening and what
                you have in mind.
              </p>
              <a href={"mailto:" + email}>{email}</a>
            </div>
            <Form type="Speaking & advisory" />
          </div>
        </section>
        <footer className="wrap vkFooter">
          <a href="#home" aria-label="Back to top">
            <Mark />
          </a>
          <Networks />
        </footer>
      </main>
    </MotionConfig>
  );
}
