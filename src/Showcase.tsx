import { useState } from "react";
import { Mail, Phone } from "lucide-react";
import "./showcase.css";
const projects = [
  ["rawtalks", "Raw Talks with VK", "Podcast"],
  ["vamshi", "Vamshi Kurapati", "Personal site"],
  ["rawnanimous", "Rawnanimous Media", "Media studio"],
  ["swio", "SWIO", "Business services"],
];
export default function Showcase() {
  const [selected, set] = useState(0);
  const [path, name] = projects[selected];
  return (
    <main
      className="folio"
      aria-label="Vamshi Kurapati · Four website concepts by Ache Nishwith"
    >
      <header>
        <div>
          <svg width="40" height="34" viewBox="0 0 40 34" aria-hidden>
            <path
              d="M0 32L11 2H18L7 32ZM12 32L23 2L33 20V2H40V32H33L24 16L19 32Z"
              fill="currentColor"
            />
          </svg>
          Ache Nishwith
        </div>
        <address>
          <a href="mailto:nishwithache@gmail.com">
            <Mail />
            nishwithache@gmail.com
          </a>
          <a href="tel:+919014350017">
            <Phone />
            +91 90143 50017
          </a>
        </address>
      </header>
      <div className="folioGrid">
        <div>
          <div className="folioKicker">
            Website concepts &nbsp; / &nbsp; 01–04
          </div>
          <h1>
            Vamshi
            <br />
            Kurapati<span>.</span>
          </h1>
          <nav aria-label="Website showcase">
            {projects.map(([slug, title, type], i) => (
              <a
                key={slug}
                href={"/" + slug}
                onPointerEnter={() => set(i)}
                onFocus={() => set(i)}
                data-active={selected === i}
              >
                <small>0{i + 1}</small>
                <strong>{title}</strong>
                <span>{type}</span>
                <img
                  src={"/showcase/" + slug + ".jpg"}
                  width="1380"
                  height="852"
                  alt=""
                />
              </a>
            ))}
          </nav>
        </div>
        <div className="folioPreview">
          <a href={"/" + path} aria-label={"Open " + name}>
            <div className="folioScreen">
              {projects.map(([id], i) => (
                <img
                  key={id}
                  data-active={i === selected}
                  src={"/showcase/" + id + ".jpg"}
                  width="1380"
                  height="852"
                  alt=""
                />
              ))}
            </div>
            <div className="folioCaption">
              <span>
                0{selected + 1} &nbsp; / &nbsp; {name}
              </span>
              <b>Open website</b>
            </div>
          </a>
        </div>
      </div>
      <footer>
        <span>Independent concept showcase</span>
        <span>Design & development by Ache Nishwith</span>
      </footer>
    </main>
  );
}
