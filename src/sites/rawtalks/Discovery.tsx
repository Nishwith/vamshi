import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause } from "lucide-react";
import { shows, youtube, spotify, apple } from "../../data/episodes";
import { timing, Reveal } from "../../components/Motion";
const brands = [
  ["hashpro-academy.webp", "HashPro Academy"],
  ["10000-coders.webp", "10000 Coders"],
  ["policy-bazaar.webp", "Policybazaar"],
  ["scaler.webp", "Scaler"],
  ["tones-fashion.webp", "Tones Fashion"],
  ["vijay-sales.webp", "Vijay Sales"],
  ["hdfc.png", "HDFC"],
  ["heritage.webp", "Heritage"],
  ["tricorder.webp", "Tricorder"],
  ["smart-vision.webp", "Smart Vision"],
];
const reviews = [
  [15, "Yashwanth on the full interview and its value for young viewers"],
  [16, "Viewer feedback from @mrshelby8838"],
  [17, "A comment from @KiranKumarKyasa"],
  [18, "A note from @koteswararao5591"],
  [19, "Feedback from @muralimanohar2130"],
  [5, "A viewer reflects on Hyderabad’s IT industry"],
] as const;
const descriptions = [
  "Ram Miriyala traces his sound from Carnatic lessons to Telugu folk music and independent releases.",
  "Tharun Bhascker takes us behind the camera to explore how creative choices shape the business of film.",
  "At JNTU, students take the mic. Watch highlights from the fifth edition of Telugu Open Mic.",
];
export function Platforms({ video }: { video?: string }) {
  return (
    <div className="listenIcons">
      {[
        [
          "YouTube",
          video || youtube,
          <svg viewBox="0 0 24 24">
            <rect y="4" width="24" height="16" rx="5" fill="#ff1a27" />
            <path d="M10 8v8l6-4Z" fill="white" />
          </svg>,
        ],
        [
          "Spotify",
          spotify,
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="12" fill="#1ed760" />
            <path
              d="M5 8q8-2 15 1.5M6 12q7-1.8 13 1.5M7 16q6-1.4 10 1"
              stroke="black"
              strokeWidth="1.9"
              strokeLinecap="round"
              fill="none"
            />
          </svg>,
        ],
        [
          "Apple Podcasts",
          apple,
          <svg viewBox="0 0 24 24">
            <rect width="24" height="24" rx="6" fill="#ae42da" />
            <g
              stroke="white"
              fill="none"
              strokeWidth="1.4"
              strokeLinecap="round"
            >
              <path d="M8.6 18.8a8 8 0 1 1 6.8 0M9 15.5a5.3 5.3 0 1 1 6 0" />
            </g>
            <g fill="white">
              <circle cx="12" cy="10" r="2.1" />
              <path d="M10 14.6c0-2 4-2 4 0l-.6 5.1c-.2 1.4-2.6 1.4-2.8 0z" />
            </g>
          </svg>,
        ],
        ...(!video
          ? [
              [
                "WhatsApp Channel",
                "https://wa.openinapp.link/i6dfx",
                <svg viewBox="0 0 24 24">
                  <path fill="#25d366" d="M2 22l1.5-5A10.4 10.4 0 1 1 7 21Z" />
                  <path
                    d="M7 6q-3 3 2 8t8 2l-3-2-1 1q-3-1-5-5l1-1Z"
                    fill="white"
                    stroke="white"
                    strokeLinejoin="round"
                  />
                </svg>,
              ],
            ]
          : []),
      ].map(([name, url, icon]) => (
        <a
          key={String(name)}
          title={String(name)}
          aria-label={String(name)}
          href={String(url)}
          target="_blank"
          rel="noreferrer"
        >
          {icon}
        </a>
      ))}
    </div>
  );
}
export function Formats() {
  const [index, choose] = useState(0),
    show = shows[index];
  return (
    <section className="wrap section" id="Shows">
      <h2>
        More shows<span>.</span>
      </h2>
      <Reveal className="formatStage">
        <a
          href={show.url}
          aria-label={"Watch " + show.name}
          target="_blank"
          rel="noreferrer"
          className="formatArt"
        >
          <AnimatePresence initial={false}>
            <motion.img
              key={show.image}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={timing}
              src={"/" + show.image + ".jpg"}
              alt={show.name}
            />
          </AnimatePresence>
          <span>
            <Play fill="currentColor" size={18} /> Watch now
          </span>
        </a>
        <div className="formatList">
          {shows.map((s, i) => (
            <button
              key={s.name}
              aria-expanded={i === index}
              onClick={() => choose(i)}
            >
              <div>
                <small>0{i + 1}</small>
                <b>{s.name}</b>
                <img loading="lazy" src={"/" + s.image + ".jpg"} alt="" />
              </div>
              <AnimatePresence initial={false}>
                {index === i && (
                  <motion.div
                    className="showCopy"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={timing}
                  >
                    <p>{descriptions[i]}</p>
                    <small>
                      {
                        [
                          "1:59:31 · 1.8M views",
                          "2:14:32 · Behind the scenes",
                          "07:49 · Campus highlights",
                        ][i]
                      }
                    </small>
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
export function Community() {
  const [paused, pause] = useState(false);
  return (
    <section className="section audience">
      <div className="wrap">
        <h2>
          Brand partners<span>.</span>
        </h2>
        <Reveal className="brandWall">
          {brands.map(([path, n]) => (
            <div key={n}>
              <img loading="lazy" src={"/partners/" + path} alt={n} />
            </div>
          ))}
        </Reveal>
        <div className="reviewTitle">
          <h2>
            Viewer notes<span>.</span>
          </h2>
          <button
            className="pause"
            aria-label={paused ? "Play reviews" : "Pause reviews"}
            onClick={() => pause(!paused)}
          >
            {paused ? <Play /> : <Pause />}
          </button>
        </div>
      </div>
      <div className={"reviewRoll " + (paused ? "paused" : "")}>
        <div>
          {[0, 1].map((i) => (
            <div key={i} aria-hidden={!!i}>
              {reviews.map(([id, alt]) => (
                <img key={id} src={"/reviews/" + id + ".png"} alt={alt} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="wrap credit">
        Viewer comments from{" "}
        <a href="https://rawtalks.in/" target="_blank">
          rawtalks.in
        </a>
      </div>
    </section>
  );
}
