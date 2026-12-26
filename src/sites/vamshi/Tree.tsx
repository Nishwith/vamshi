import { motion } from "framer-motion";
import { useChapters } from "./useChapters";
import { watch } from "../../data/episodes";
const companies = [
  [
    "Raw Talks",
    "Founder & host",
    "A Telugu podcast where a question can take two hours to answer. Vamshi has hosted everyone from champion shooter Esha Singh to his own mother.",
    "Explore the podcast",
    "/rawtalks",
    "#fff8ed",
    "/raw-talks.png",
  ],
  [
    "Swio",
    "Co-founder",
    "A first stop for founders in Hyderabad who need help registering a company, designing a brand or finding their first customers.",
    "Explore Swio",
    "/swio",
    "#fff",
    "/vamshi/swio.png",
  ],
  [
    "HashPro",
    "Education",
    "Students practise digital marketing by planning campaigns, working with search engines and measuring how their ads perform.",
    "Visit HashPro",
    "https://www.hashproacademy.com/",
    "#242424",
    "/vamshi/hashpro.png",
  ],
  [
    "Rawnanimous",
    "Founder",
    "The production company behind Raw Talks. The team also brings musicians together for Raw Jam and works with brands on original shows.",
    "Explore the studio",
    "/rawnanimous",
    "#a9151c",
    "/vamshi/rawnanimous.png",
  ],
  [
    "Raw Fund",
    "Startup investing",
    "Vamshi introduced Raw Fund in a conversation with Karthik Reddy about what happens when a founder goes looking for capital.",
    "Watch the announcement",
    watch("J78--rp4ehc"),
    "#141212",
    "/vamshi/fund.svg",
  ],
];
export default function Tree() {
  const { index, set, reduce, ref } = useChapters(companies.length);
  const [name, role, description, label, url] = companies[index];
  return (
    <>
      <section ref={ref} id="Ventures" className="vkScroll">
        <div className="wrap vkSection vkPin">
          <h2>
            The <em>ventures.</em>
          </h2>
          <div className="vkBusiness">
            <div className="vkList">
              {companies.map(([title], i) => (
                <button
                  key={title}
                  aria-pressed={index === i}
                  onClick={() => set(i)}
                >
                  <small>0{i + 1}</small>
                  {title}
                </button>
              ))}
            </div>
            <div>
              <motion.div
                className="vkDeck"
                drag="x"
                dragSnapToOrigin
                onDragEnd={(_, info) => {
                  if (Math.abs(info.offset.x) > 40)
                    set(
                      Math.max(
                        0,
                        Math.min(
                          companies.length - 1,
                          index - Math.sign(info.offset.x),
                        ),
                      ),
                    );
                }}
              >
                {companies.map(([title, , , , , color, logo], i) => {
                  const pos = i - index,
                    gone = pos < 0;
                  return (
                    <motion.div
                      className="vkCard"
                      key={title}
                      aria-hidden={pos !== 0}
                      style={{
                        backgroundColor: color,
                        zIndex: companies.length - i,
                        pointerEvents: pos === 0 ? "auto" : "none",
                      }}
                      initial={false}
                      animate={{
                        x: gone ? "-74%" : "0%",
                        y: gone ? 36 : -Math.min(pos, 3) * 12,
                        rotate: gone ? -19 : pos * 3,
                        rotateY: gone ? -36 : 0,
                        rotateX: 0,
                        scale: gone ? 1.03 : 1 - pos * 0.045,
                        opacity: gone || pos > 2 ? 0 : 1,
                      }}
                      transition={
                        reduce
                          ? { duration: 0 }
                          : {
                              type: "spring",
                              stiffness: 143,
                              damping: 21,
                              mass: 0.88,
                              opacity: {
                                duration: 0.27,
                                delay: gone ? 0.08 : 0,
                              },
                            }
                      }
                      whileHover={
                        pos === 0 && !reduce
                          ? { rotateY: -5, rotateX: 4 }
                          : undefined
                      }
                    >
                      <img draggable={false} src={logo} alt={title + " logo"} />
                    </motion.div>
                  );
                })}
              </motion.div>
              <motion.div
                className="vkDetail"
                key={name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                aria-live="polite"
              >
                <h3>
                  {name} · {role}
                </h3>
                <p>{description}</p>
                <a href={url}>{label}</a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      <div className="wrap vkBoard">
        <details>
          <summary>Other board roles</summary>
          <p>
            In 2026, Vamshi joined the boards of Scorch Sports and Stayoapp
            Hospitality.{" "}
            <a href="https://www.thecompanycheck.com/company/scorch-sports-private-limited/U93110TS2026PTC214382">
              Company records
            </a>
          </p>
        </details>
      </div>
    </>
  );
}
