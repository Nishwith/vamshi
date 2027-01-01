import { motion } from "framer-motion";
import { timing } from "../../components/Motion";
import { youtube } from "../../data/episodes";
export function Mark() {
  return (
    <svg viewBox="0 0 96 56" width="64" role="img" aria-label="VK">
      <path
        fill="currentColor"
        d="M1 2h15l6 34L39 2h15L27 54H13zM57 2h14l-5 22L83 2h13L76 28l10 26H70l-7-22-5 22H44z"
      />
    </svg>
  );
}
export const profiles = [
  [
    "YouTube",
    youtube,
    "M23 7c-.3-1.8-1-2.6-2.8-2.8a72 72 0 0 0-16.4 0C2 4.4 1.3 5.2 1 7a29 29 0 0 0 0 10c.3 1.8 1 2.6 2.8 2.8a72 72 0 0 0 16.4 0C22 19.6 22.7 18.8 23 17a29 29 0 0 0 0-10ZM10 8l6.5 4-6.5 4Z",
  ],
  [
    "Instagram",
    "https://www.instagram.com/thevamshikurapati/",
    "M8 1h8q7 0 7 7v8q0 7-7 7H8q-7 0-7-7V8q0-7 7-7Zm0 2Q3 3 3 8v8q0 5 5 5h8q5 0 5-5V8q0-5-5-5Zm4 3a6 6 0 1 0 0 12 6 6 0 1 0 0-12Zm0 2a4 4 0 1 0 0 8 4 4 0 1 0 0-8Zm6-3.5a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 1 0 0-2.8Z",
  ],
  [
    "LinkedIn",
    "https://www.linkedin.com/in/thevamshikurapati/",
    "M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2ZM4 9h3.3v11H4Zm1.65-5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 1 0 0-3.8ZM10 9v11h3.3v-6q0-2.2 1.9-2.2T17 14v6h3.3v-6.7q0-4.6-3.95-4.6-2 0-3.1 1.7V9Z",
  ],
];
export function Networks() {
  return (
    <div className="vkNetworks">
      {profiles.map(([name, href, d]) => (
        <a
          key={name}
          href={href}
          aria-label={name}
          title={name}
          target="_blank"
          rel="noreferrer"
        >
          <svg width="23" viewBox="0 0 24 24" aria-hidden>
            <path fill="currentColor" fillRule="evenodd" d={d} />
          </svg>
        </a>
      ))}
    </div>
  );
}
export default function Hero() {
  return (
    <section className="vkCover">
      <div className="wrap">
        <div className="vkOrigin">
          <span lang="te">నమస్కారం!</span> Hyderabad, India
        </div>
        <h1>
          {["Vamshi", "Kurapati"].map((name, i) => (
            <motion.span
              key={name}
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...timing, delay: i * 0.11 }}
            >
              {name}{" "}
            </motion.span>
          ))}
        </h1>
        <p>
          Entrepreneur and host of <a href="/rawtalks">Raw Talks With VK</a>, a
          Telugu podcast about work, money and the decisions that shape our
          lives.
        </p>
        <div className="vkActions">
          <a className="btn" href="#Journey">
            My journey
          </a>
          <Networks />
        </div>
      </div>
      <figure>
        <img
          src="/vamshi/raw-talks-120.jpg"
          fetchPriority="high"
          width="800"
          height="800"
          alt="Vamshi Kurapati listening during Raw Talks episode 120"
        />
      </figure>
      <div className="vkStripe" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
    </section>
  );
}
