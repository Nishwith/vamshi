import { useState } from "react";
import { motion } from "framer-motion";
import {
  Layers,
  Building2,
  PenTool,
  Monitor,
  MessagesSquare,
  ChartNoAxesCombined,
  ArrowUpRight,
} from "lucide-react";
import { Nav, Modal, Form, wa } from "../../components/shared";
import { Reveal, Rail, Tabs, timing } from "../../components/Motion";
import { clients, services } from "../../data/business";
const cases = [
  ["Simplify diagnostic bookings", "Appointment completion"],
  ["Explain product ingredients at checkout", "Repeat purchases"],
  ["Connect mobile offers to nearby stores", "Store enquiries"],
  ["Introduce the heritage behind the product", "Retail enquiries"],
  ["Help families plan a campus visit", "Admission enquiries"],
  ["Help shoppers compare devices", "Product enquiries"],
  ["Make the catalogue easier to browse", "Catalogue visits"],
  ["Give new visitors a clear enquiry path", "Qualified leads"],
  ["Test a visual identity across social formats", "Engaged visits"],
];
const steps = [
  ["Consultation", "Map the business, audience and current constraints."],
  [
    "Strategy",
    "Agree on priority channels, milestones and measures of success.",
  ],
  ["Execution", "Build the assets, publish the site and launch campaigns."],
  ["Growth", "Review results and reinvest in the channels that work."],
];
export default function Swio() {
  const [stage, set] = useState(0),
    [all, expand] = useState(false),
    [client, inspect] = useState(-1),
    [step, move] = useState(0),
    [service, pick] = useState("");
  return (
    <main id="home" aria-label="Swio — One Stop Solution" className="swio">
      <Nav
        logo={
          <b className="flex items-center gap-2 text-3xl">
            <Layers color="#059669" />
            swio
          </b>
        }
        links={["Services", "Clients", "Process"]}
        action={
          <a href="#Consult" className="btn">
            Book consultation ↗
          </a>
        }
      />
      <div className="swhero">
        <div className="wrap">
          <small>Swio — One Stop Solution.</small>
          <h1>
            Business Setup
            <br />
            Made <em>Simple.</em>
          </h1>
          <p>Your Growth, Our Mission.</p>
          <div className="stepsArt" aria-hidden>
            {[0, 1, 2, 3, 4].map((i) => (
              <motion.i
                key={i}
                initial={{ height: 0 }}
                animate={{ height: (i + 1) * (14 + stage * 2) + "%" }}
                transition={{ ...timing, delay: i * 0.06 }}
              />
            ))}
          </div>
          <div className="router">
            <h3>Where are you today?</h3>
            <Tabs
              id="stage"
              items={[
                "01. Just an Idea",
                "02. Launching Brand",
                "03. Scaling Revenue",
              ]}
              active={stage}
              choose={(i) => {
                set(i);
                expand(false);
                pick("");
              }}
            />
          </div>
        </div>
      </div>
      <section className="wrap section" id="Services">
        <div className="serviceHead">
          <h2>{all ? "All services" : "Recommended services"}</h2>
          <button onClick={() => expand(!all)}>
            {all ? "View recommendations" : "All 5 services"} ↗
          </button>
        </div>
        <div className="services">
          {services.map(([n, d, groups], i) => {
            const Icon = [
              Building2,
              PenTool,
              Monitor,
              MessagesSquare,
              ChartNoAxesCombined,
            ][i];
            return (
              (all || groups.includes(stage)) && (
                <motion.button
                  layout
                  key={n}
                  initial={{ opacity: 0.3, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={timing}
                  onClick={() => pick(service === n ? "" : n)}
                  aria-expanded={service === n}
                >
                  <Icon size={40} />
                  <small>
                    {groups.includes(stage)
                      ? "Recommended"
                      : "Service 0" + (i + 1)}
                  </small>
                  <h3>
                    {n} {service === n ? "−" : "+"}
                  </h3>
                  <p>{d}</p>
                  {service === n && (
                    <strong>
                      {
                        [
                          "Start with entity type and founder documents.",
                          "Start with a positioning workshop and visual references.",
                          "Start with a sitemap and one conversion goal.",
                          "Start with a channel audit and content calendar.",
                          "Start with conversion tracking and an ad budget.",
                        ][i]
                      }
                    </strong>
                  )}
                </motion.button>
              )
            );
          })}
        </div>
        {service && (
          <a className="btn mt-5" href="#Consult">
            Discuss {service} ↗
          </a>
        )}
      </section>
      <section id="Clients" className="section">
        <h2 className="wrap">Our clients</h2>
        <Rail items={clients.map((c) => c[0])} />
        <div className="wall wrap">
          {clients.map(([n, c], i) => (
            <button key={n} onClick={() => inspect(i)}>
              <b>{n}</b>
              <span>{i < 6 ? c : "View sample study"}</span>
              <ArrowUpRight />
            </button>
          ))}
        </div>
      </section>
      <section className="section wrap" id="Process">
        <h2>How we work</h2>
        <div className="track">
          <motion.div
            animate={{ width: 25 * (step + 1) + "%" }}
            transition={timing}
          />
          {steps.map(([n], i) => (
            <button key={n} aria-pressed={i === step} onClick={() => move(i)}>
              0{i + 1}
              <b>{n}</b>
            </button>
          ))}
        </div>
        <p aria-live="polite">{steps[step][1]}</p>
      </section>
      <footer id="Consult">
        <div className="wrap section split">
          <div>
            <h2>Book a consultation</h2>
            <h3>Vamshi Kurapati</h3>
            <p>Founder & MD</p>
            <h3>Pranavi Gupta</h3>
            <p>Co-founder & CEO</p>Himayatnagar, Hyderabad
            <p>
              <a href="tel:+919666663616">+91 9666663616</a> ·{" "}
              <a href={wa}>WhatsApp Quick-Chat ↗</a>
            </p>
          </div>
          <Form
            key={service + stage}
            chat
            type={
              "Swio consultation · " +
              ["Idea", "Launch", "Scale"][stage] +
              " " +
              service
            }
          />
        </div>
        <div className="wrap pb-8">
          © 2026 Swio Corporate and ITES Pvt. Ltd.
        </div>
      </footer>
      {client >= 0 && (
        <Modal title={clients[client][0]} close={() => inspect(-1)} drawer>
          <small>
            Sample Case Study Layout — Ready for Swio's Real Metrics
          </small>
          <h2>{clients[client][0]}</h2>
          {client < 6 && <p>{clients[client][1]}</p>}
          <hr />
          <p>Proposed focus</p>
          <h3>{cases[client][0]}</h3>
          <p>Suggested measure</p>
          <h3>{cases[client][1]}</h3>
          <p>Campaign details and outcomes pending client approval.</p>
          <a className="btn" href="#Consult" onClick={() => inspect(-1)}>
            Discuss your project ↗
          </a>
        </Modal>
      )}
    </main>
  );
}
