import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Form, email } from "../../components/shared";
import { Reveal } from "../../components/Motion";
import { youtube } from "../../data/episodes";
import { productions, frame } from "./productions";
import { People } from "./People";
import { Stage, Notes } from "./Stage";
import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/onest";
import "./agency.css";
import { AgencyModal, Project, type Selection } from "./Interactions";
import "./polish.css";
function Brand() {
  return (
    <a href="#home" className="rmBrand">
      <img src="/vamshi/rawnanimous.png" alt="Rawnanimous Media" />
    </a>
  );
}
export default function Agency() {
  const [menu, toggle] = useState(false);
  const [selected, inspect] = useState<Selection | null>(null);
  const [enquiry, open] = useState(false);
  function start() {
    toggle(false);
    open(true);
  }
  return (
    <MotionConfig reducedMotion="user">
      <main className="agency" id="home" aria-label="Rawnanimous Media">
        <header
          className="rmHead rmInner"
          onKeyDown={(e) => {
            if (e.key === "Escape") toggle(false);
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
          }}
        >
          <Brand />
          <nav
            id="rmNav"
            className={menu ? "expanded" : ""}
            aria-label="Agency"
          >
            {["Work", "Studio", "Team", "Partnerships", "Contact"].map((n) => (
              <a key={n} href={"#" + n} onClick={() => toggle(false)}>
                {n}
              </a>
            ))}
          </nav>
          <button className="btn" aria-haspopup="dialog" onClick={start}>
            Get in touch
          </button>
          <button
            className="rmMenu"
            aria-expanded={menu}
            aria-controls="rmNav"
            aria-label="Menu"
            onClick={() => toggle(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </header>
        <Stage />
        <section className="rmPaper" id="Work">
          <div className="rmInner rmSpace">
            <div className="rmRule rmMeta">
              Selected work <span>Four original series</span>
            </div>
            <div className="rmGrid">
              {productions.map((p, i) => (
                <Project key={p.id} show={p} index={i} inspect={inspect} />
              ))}
            </div>
          </div>
        </section>
        <section className="rmInner rmSpace" id="Studio">
          <div className="rmRule rmMeta">
            The studio <a href="/vamshi">Vamshi Kurapati</a>
          </div>
          <div className="rmSplit">
            <Reveal>
              <img
                className="rmStudio"
                src={frame(productions[0], 2)}
                loading="lazy"
                alt="Vamshi Kurapati on the outdoor set of Raw Jam"
              />
            </Reveal>
            <Reveal>
              <h2>
                Made in
                <br /> Hyderabad<span>.</span>
              </h2>
              <p>
                Led by <a href="/vamshi">Vamshi Kurapati</a>, our team
                researches guests, records conversations and edits each show for
                Telugu audiences. For Raw Jam we took the studio outdoors. For
                Telugu Open Mic we took the microphones to JNTU.
              </p>
              <a className="rmText" href="/rawtalks">
                Explore Raw Talks With VK
              </a>
            </Reveal>
          </div>
        </section>
        <People />
        <section className="rmPaper" id="Partnerships">
          <div className="rmInner rmSpace">
            <div className="rmRule rmMeta">
              Partnerships<span>Episode mentions</span>
            </div>
            <Reveal>
              <h2>
                In the episode<span>.</span>
              </h2>
            </Reveal>
            <div className="rmPartners">
              {productions
                .filter((p) => p.partner)
                .map((p) => (
                  <button
                    key={p.id}
                    aria-haspopup="dialog"
                    onClick={() => inspect({ show: p, still: 1 })}
                  >
                    <img src={frame(p, 1)} alt="" loading="lazy" />
                    <span>
                      <small className="rmMeta">{p.name}</small>
                      <b>{p.partner}</b>
                      {p.placement}
                    </span>
                  </button>
                ))}
            </div>
          </div>
        </section>
        <footer id="Contact" className="rmInner rmSpace">
          <div className="rmRule rmMeta">
            Contact <a href="#home">Back to top</a>
          </div>
          <a className="rmEmail" href={"mailto:" + email}>
            {email}
          </a>
          <div className="rmEnd">
            <Brand />
            <span>Rawnanimous Media Private Limited · Hyderabad</span>
            <a href={youtube}>YouTube</a>
            <a href="https://www.instagram.com/rawtalkswithvk/">Instagram</a>
            <button onClick={start}>Enquire about partnerships</button>
          </div>
        </footer>
        {selected && (
          <AgencyModal title={selected.show.name} close={() => inspect(null)}>
            <Notes show={selected.show} initial={selected.still} />
          </AgencyModal>
        )}
        {enquiry && (
          <AgencyModal
            title="Partnership enquiry"
            drawer
            close={() => open(false)}
          >
            <h2>Partnership enquiry</h2>
            <p>Hyderabad · {email}</p>
            <Form type="Partnership enquiry" />
          </AgencyModal>
        )}
      </main>
    </MotionConfig>
  );
}
