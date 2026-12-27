import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Menu, X, ChevronDown, Pause, Play } from "lucide-react";
import { Enquiry } from "./Enquiry";
import { services, clients } from "../../data/business";
import { Sequences } from "./Sequences";
import { Spiral } from "./Spiral";
import "@fontsource-variable/onest";
import "@fontsource/instrument-serif/400-italic.css";

const marks = [
  "mr.yoda.png",
  "shushu.avif",
  "cellbay.png",
  "ambica.png",
  "walkertown.png",
  "tones.png",
  "annapoorna.png",
  "ghm.png",
  "sacred-beast.webp",
];
const stages = ["Starting out", "Launching a brand", "Growing sales"];
const people = [
  ["vamshi-kurapati", "Vamshi Kurapati", "Founder & Managing Director"],
  ["pranavi-gupta", "Pranavi Gupta", "Co-founder & CEO"],
];
const ease = [0.22, 1, 0.36, 1] as const;

export default function Swio() {
  const [stage, set] = useState(-1),
    [open, pick] = useState(-1),
    [menu, toggle] = useState(false);
  const reduced = useReducedMotion(),
    [paused, pause] = useState(false);
  const reveal = {
    initial: reduced ? (false as const) : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.1 },
    transition: { duration: 0.72, ease },
  };
  return (
    <main
      id="home"
      aria-label="SWIO — Business registration, branding and marketing"
      className="swio"
    >
      <div className="swSky">
        <header
          className="swNav wrap"
          onKeyDown={(e) => {
            if (e.key === "Escape") toggle(false);
          }}
        >
          <a href="#home" onClick={() => toggle(false)}>
            <img
              width="270"
              height="55"
              src="/vamshi/swio.png"
              alt="Swio home"
            />
          </a>
          <nav id="swMenu" data-open={menu}>
            {[
              "About",
              "Services",
              "Why Swio",
              "Clients",
              "Process",
              "Founders",
            ].map((s) => (
              <a
                key={s}
                href={"#" + s.replace(" ", "")}
                onClick={() => toggle(false)}
              >
                {s}
              </a>
            ))}
          </nav>
          <a className="btn" href="#Consult" onClick={() => toggle(false)}>
            Get in touch
          </a>
          <button
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-controls="swMenu"
            aria-expanded={menu}
            onClick={() => toggle(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </header>
        <div className="swHero wrap">
          <div className="swIntro">
            <motion.div {...reveal} className="swLabel">
              One Stop Business Solution
            </motion.div>
            <h1>
              {["Swio -", "One Stop", "Solution"].map((word, i) => (
                <span key={word}>
                  <motion.span
                    initial={reduced ? false : { y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.88, delay: 0.09 * i, ease }}
                  >
                    {i === 2 ? <em>{word}</em> : word}{" "}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.div
              {...reveal}
              transition={{ ...reveal.transition, delay: 0.24 }}
            >
              <p>
                From business registration to branding and digital growth, we
                help you turn ideas into scalable businesses.
              </p>
              <div className="swActions">
                <a className="btn" href="#Consult">
                  Get started
                </a>
                <a href="#Services">
                  Explore services <ChevronDown size={16} />
                </a>
              </div>
            </motion.div>
          </div>
          <Spiral />
        </div>
      </div>
      <section id="Clients" aria-label="Swio clients">
        <div className="wrap swLogos">
          <h2>Trusted by</h2>
          <div className="swTape">
            <div style={{ animationPlayState: paused ? "paused" : undefined }}>
              {[0, 1].map((n) => (
                <div className="wall" key={n} aria-hidden={n === 1}>
                  {marks.map((file, i) => (
                    <img key={file} src={"/swio/" + file} alt={clients[i][0]} />
                  ))}
                </div>
              ))}
            </div>
          </div>
          {!reduced && (
            <button
              onClick={() => pause(!paused)}
              aria-label={paused ? "Play client logos" : "Pause client logos"}
            >
              {paused ? <Play size={15} /> : <Pause size={15} />}
            </button>
          )}
        </div>
      </section>
      <section id="About" className="swBlock wrap swStory">
        <div>
          <div className="swLabel">Who we are</div>
          <h2>
            What is <em>Swio?</em>
          </h2>
        </div>
        <motion.div {...reveal}>
          <p>
            Swio is a business services company based in Hyderabad. We help
            founders register a company, build a brand and reach their first
            customers online.
          </p>
          <p>
            Since 2018, we’ve brought legal support, design, development and
            marketing together so entrepreneurs can work with one team
            throughout.
          </p>
          <a href="#Services">Explore our services</a>
        </motion.div>
        <div className="swWords" aria-label="Register. Brand. Grow.">
          {["Register.", "Brand.", "Grow."].map((word, i) => (
            <motion.span
              key={word}
              aria-hidden
              {...reveal}
              transition={{ ...reveal.transition, delay: i * 0.12 }}
            >
              {word}
            </motion.span>
          ))}
          <svg aria-hidden viewBox="0 0 1100 135" preserveAspectRatio="none">
            <motion.path
              d="M0 105 C300 141 682 52 834 110 S1136 91 1070 31 S798 18 819 81 S1076 104 1099 78"
              initial={reduced ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease }}
            />
          </svg>
        </div>
      </section>
      <Sequences
        stages={stages}
        stage={stage}
        filter={(i) => {
          set(i);
          pick(-1);
        }}
        choose={pick}
      />
      <section className="wrap swBlock swFound" id="Founders">
        <motion.div {...reveal}>
          <div className="swLabel">Leadership</div>
          <h2>
            Meet the <em>founders.</em>
          </h2>
          <p>Vamshi Kurapati and Pranavi Gupta lead Swio from Hyderabad.</p>
        </motion.div>
        {people.map(([file, name, title]) => (
          <motion.figure {...reveal} key={file}>
            <div>
              <img loading="lazy" src={"/swio/" + file + ".jpg"} alt={name} />
            </div>
            <figcaption>
              <h3>{name}</h3>
              {title}
            </figcaption>
          </motion.figure>
        ))}
      </section>
      <footer id="Consult">
        <div className="swBlock wrap swContact">
          <div>
            <div className="swLabel">Get in touch</div>
            <h2>
              Let’s build your <em>business.</em>
            </h2>
            <address>
              <a href="mailto:swiocorporate@gmail.com">
                swiocorporate@gmail.com
              </a>
              <a href="tel:+919666663616">+91 9666663616</a>Himayatnagar,
              Hyderabad
            </address>
          </div>
          <div>
            <h3>{open < 0 ? "Request a consultation" : services[open][0]}</h3>
            <Enquiry
              key={stage + "-" + open}

              subject={["Swio consultation", stages[stage], services[open]?.[0]]
                .filter(Boolean)
                .join(" · ")}
            />
          </div>
        </div>
        <div className="swBase wrap">
          <a href="#home">
            <img src="/vamshi/swio.png" width="125" alt="Swio — back to top" />
          </a>
          <span>© Swio · Founded in 2018</span>
          <a href="https://www.swio.in/">Official Swio website</a>
        </div>
      </footer>
    </main>
  );
}
