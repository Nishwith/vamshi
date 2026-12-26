import { useState } from "react";
import { motion } from "framer-motion";
import { profiles } from "./Hero";
import { watch } from "../../data/episodes";
import { timing } from "../../components/Motion";

const posts = [
  [
    "What makes a good bet?",
    "In the 150th special, Vamshi sits down with Blume Ventures co-founder Karthik Reddy. They go back to the dot-com crash before getting into venture capital and Raw Fund.",
    "Watch the episode",
    watch("J78--rp4ehc"),
    "/J78--rp4ehc.jpg",
  ],
  [
    "A minute with VK",
    "Short on time? Vamshi shares clips from the show on his personal account. The Raw Talks feed collects highlights across guests, from Telugu cinema to sport.",
    "Browse Raw Talks",
    "https://www.instagram.com/rawtalkswithvk/",
    "/community/RANA.webp",
  ],
  [
    "The wall of logos",
    "When Vamshi met investor Vani Kola for episode 98, he joked about the wall of companies she’d backed. He shared his opening remark on LinkedIn.",
    "Read Vamshi’s post",
    "https://www.linkedin.com/posts/thevamshikurapati_seeing-all-those-logos-of-the-brands-you-activity-7350765880969973760-RCt6",
    "",
  ],
];
export default function Stories() {
  const [index, set] = useState(0);
  const [title, body, label, url, image] = posts[index];
  return (
    <section id="Channels" className="wrap vkSection">
      <h2>
        Find Vamshi <em>online.</em>
      </h2>
      <div className="vkSocial">
        <div>
          {profiles.map(([name, , d], i) => (
            <button
              key={name}
              aria-pressed={i === index}
              onClick={() => set(i)}
            >
              <svg width="29" viewBox="0 0 24 24">
                <path fill="currentColor" fillRule="evenodd" d={d} />
              </svg>
              {name}
            </button>
          ))}
        </div>
        <motion.article
          key={index}
          aria-live="polite"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={timing}
        >
          {image ? (
            <a href={url} target="_blank" aria-label={label}>
              <img loading="lazy" src={image} alt="" />
            </a>
          ) : (
            <a
              className="vkPost"
              href="https://www.linkedin.com/posts/thevamshikurapati_rawtalkswithvk-startup-marketing-activity-7037407122959069185-nv_T"
              target="_blank"
            >
              <small>Also on LinkedIn</small>Why Vamshi asked actor Prince Cecil
              about starting a business.<u>Read the post</u>
            </a>
          )}
          <div>
            <h3>{title}</h3>
            <p>{body}</p>
            <a target="_blank" href={url}>
              {label}
            </a>{" "}
            <a target="_blank" href={profiles[index][1]}>
              Open {profiles[index][0]}
            </a>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
