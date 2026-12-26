import { useState } from "react";
import { motion } from "framer-motion";
import { Play, ArrowUpRight } from "lucide-react";
import { Nav, Modal, Form, email } from "../../components/shared";
import { Count, Reveal, timing } from "../../components/Motion";
import { proof, capabilities } from "../../data/business";
import { shows } from "../../data/episodes";
import Wave from "./Wave";
const thesis = [
  [
    "Depth Over Noise",
    "Two-hour interviews and documentaries give guests room to explain the decisions behind their stories.",
  ],
  [
    "Short-Form Velocity",
    "Reels and Shorts bring new viewers into the conversation. Shorts account for 86.4% of views.",
  ],
  [
    "Commercial Conversion",
    "We connect Telugu audiences with D2C, fintech and enterprise brands, then track responses through campaign links and codes.",
  ],
];
const formats = [
  [
    "Host-Read Integration",
    "A host introduction, a mid-roll read and a tracked link.",
    "Fintech and consumer products that need context.",
    "Focused · one episode",
  ],
  [
    "Dedicated Brand Episode",
    "Research, a studio interview, a full edit and three cutdowns.",
    "Enterprise teams sharing a founder or product story.",
    "Extended · episode and social",
  ],
  [
    "Shorts Distribution Blitz",
    "Six vertical edits with captions, hooks and a publishing plan.",
    "D2C launches and seasonal retail campaigns.",
    "Broad · Shorts and Reels",
  ],
  [
    "Documentary Brand Film",
    "A field shoot, interviews, a master film and a trailer.",
    "Companies showing how their work happens on the ground.",
    "Targeted · flagship release",
  ],
];
export default function Agency() {
  const [active, set] = useState(0),
    [format, choose] = useState(0),
    [modal, open] = useState("");
  const [name, deliver, fit, reach] = formats[format];
  const brief = (
    <button className="btn" onClick={() => open("Campaign brief")}>
      Start a brief ↗
    </button>
  );
  return (
    <main className="agency" id="home" aria-label="Rawnanimous Media">
      <Nav
        logo={<b>◩ RAWNANIMOUS</b>}
        links={["Thesis", "Reach", "Formats", "Portfolio"]}
        action={brief}
      />
      <div className="cinema">
        <Wave />
        <div className="wrap">
          <h1>
            {["We build", "attention.", "We engineer", "trust."].map(
              (line, i) => (
                <motion.span
                  key={line}
                  initial={{ y: 28, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ ...timing, delay: i * 0.055 }}
                >
                  {line}
                </motion.span>
              ),
            )}
          </h1>
          <p>
            Rawnanimous Media Private Limited — South India's flagship creator
            media, documentary production, and high-velocity distribution house.
          </p>
        </div>
      </div>
      <button className="reel wrap" onClick={() => open("Showreel preview")}>
        <span>● 72.97M views / 28 days</span>
        <b>
          <Play fill="currentColor" /> Showreel preview
        </b>
        <span>4.6M+ audience</span>
      </button>
      <section className="section wrap" id="Thesis">
        <h2>The Rawnanimous thesis</h2>
        <div className="thesis">
          {thesis.map(([n, d], i) => (
            <Reveal key={n}>
              <small>0{i + 1} /</small>
              <h3>{n}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="wrap section" id="Reach">
        <h2>The reach engine</h2>
        <div className="proof">
          {proof.map(([v, t], i) => (
            <button key={v} aria-pressed={active === i} onClick={() => set(i)}>
              <b>
                <Count value={v} />
              </b>
              {t}
            </button>
          ))}
        </div>
        <p aria-live="polite">{proof[active][2]}</p>
      </section>
      <section className="wrap section" id="Formats">
        <h2>Campaign formats</h2>
        <div className="split">
          <div>
            {formats.map(([n], i) => (
              <button
                className="format"
                key={n}
                aria-pressed={format === i}
                onClick={() => choose(i)}
              >
                {n}
                <ArrowUpRight />
              </button>
            ))}
          </div>
          <Reveal>
            <motion.div
              key={name}
              initial={{ opacity: 0.5, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={timing}
              className="deliver"
            >
              <small>Deliverables</small>
              <h3>{deliver}</h3>
              <p>Best fit · {fit}</p>
              <p>Estimated reach tier · {reach}</p>
              {brief}
            </motion.div>
          </Reveal>
        </div>
      </section>
      <section className="section wrap" id="Portfolio">
        <h2>Original shows</h2>
        {[
          {
            name: "Raw Talks With VK",
            info: "Long-form interviews",
            image: "vk",
            url: "/rawtalks",
          },
          ...shows,
        ].map((s) => (
          <a key={s.name} className="ip" href={s.url}>
            <img src={"/" + s.image + ".jpg"} alt="" />
            <b>{s.name}</b>
            <span>{s.info}</span>
            <ArrowUpRight />
          </a>
        ))}
      </section>
      <footer className="section wrap">
        <h2>Campaign brief desk</h2>
        <p>Hyderabad HQ · Around ten people led by Vamshi Kurapati</p>
        {capabilities.map((c) => (
          <div key={c}>{c}</div>
        ))}
        <p>
          <a href={"mailto:" + email}>{email}</a>
        </p>
        {brief}
      </footer>
      {modal && (
        <Modal
          title={modal}
          close={() => open("")}
          drawer={modal === "Campaign brief"}
        >
          {modal === "Campaign brief" ? (
            <>
              <h3>Campaign brief</h3>
              <p>
                {name} · {email}
              </p>
              <Form type={name} campaign />
            </>
          ) : (
            <>
              <h3>Studio showreel</h3>
              <p>
                Selected moments from Raw Talks, Raw Jam and Telugu Open Mic.
              </p>
              <div className="montage">
                {["vk", "C4PIcU8zabs", "9p8N2YPQikA", "4EPTIPTmY58"].map(
                  (id, i) => (
                    <motion.img
                      key={id}
                      src={"/" + id + ".jpg"}
                      alt=""
                      animate={{ opacity: [0, 1, 1, 0] }}
                      transition={{
                        times: [0, 0.06, 0.25, 0.31],
                        duration: 12,
                        repeat: Infinity,
                        delay: i * 3,
                      }}
                    />
                  ),
                )}
              </div>
              <a href="#Portfolio" onClick={() => open("")}>
                Explore the shows ↗
              </a>
            </>
          )}
        </Modal>
      )}
    </main>
  );
}
