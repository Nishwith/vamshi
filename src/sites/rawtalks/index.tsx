import { Wordmark } from "./Wordmark";
import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Bookmark, Play, Search, Eye, Mic } from "lucide-react";
import { Form, Nav, Modal, email } from "../../components/shared";
import {
  episodes,
  topics,
  spotify,
  youtube,
  watch,
  type Episode,
} from "../../data/episodes";
import { metrics } from "../../data/business";
import {
  Tabs,
  Count as Counter,
  Reveal,
  timing,
} from "../../components/Motion";
import { AboutRaw, Presence, RawFooter } from "./Presence";
import { Platforms, Formats, Community } from "./Discovery";

const date = (e: Episode) =>
  new Date(e.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
function Yt() {
  return (
    <svg width="24" viewBox="0 0 24 18" aria-hidden>
      <rect x="0" y="1" width="24" height="16" rx="5" fill="currentColor" />
      <path d="M10 5.5v7l6-3.5Z" fill="var(--cut,white)" />
    </svg>
  );
}
function EpisodePopup({ ep, close }: { ep: Episode; close: () => void }) {
  const [play, start] = useState(false);
  return (
    <Modal title={ep.guest} close={close}>
      <div className="videoFrame">
        {play ? (
          <iframe
            src={
              "https://www.youtube-nocookie.com/embed/" +
              ep.id +
              "?autoplay=1&rel=0"
            }
            title={ep.guest}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button aria-label={"Play " + ep.guest} onClick={() => start(true)}>
            <img src={"/" + ep.id + ".jpg"} alt="" />
            <span>
              <Play fill="white" />
            </span>
          </button>
        )}
      </div>
      <div className="epInfo">
        <small>
          {ep.num ? "EP " + ep.num + " · " : ""}
          {date(ep)} · {ep.duration} · {ep.views} views
        </small>
        <h3>{ep.guest}</h3>
        <p>{ep.role}</p>
        <Platforms video={watch(ep.id)} />
      </div>
    </Modal>
  );
}
const storageKey = "rawtalks-saved";
function Library({
  selected,
  set,
}: {
  selected?: Episode;
  set: (ep?: Episode) => void;
}) {
  const [query, search] = useState(""),
    [topic, filter] = useState(0),
    [page, go] = useState(0),
    [all, expand] = useState(false),
    [order, sort] = useState("Latest"),
    [saved, update] = useState<string[]>(() => {
      try {
        const ids = JSON.parse(localStorage.getItem(storageKey) || "[]");
        return Array.isArray(ids) ? ids : [];
      } catch {
        return [];
      }
    });
  const top = useRef<HTMLElement>(null);
  const reset = () => {
    go(0);
    expand(false);
  };
  const changePage = (i: number) => {
    go(i);
    expand(false);
    top.current?.scrollIntoView({ block: "start" });
  };
  function save(id: string) {
    const next = saved.includes(id)
      ? saved.filter((s) => s !== id)
      : [...saved, id];
    update(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      /* Storage may be unavailable in private browsing. */
    }
  }
  const views = (e: Episode) =>
    parseFloat(e.views) * (e.views.endsWith("M") ? 1000 : 1);
  const results = episodes.filter(
    (e) =>
      (order !== "Saved" || saved.includes(e.id)) &&
      (!topic || topic === e.category) &&
      [e.guest, e.role, topics[e.category], e.num, ...e.chapters]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  if (order === "Most viewed") results.sort((a, b) => views(b) - views(a));
  const pages = Math.ceil(results.length / 6),
    current = Math.max(0, Math.min(page, pages - 1)),
    visible = all ? results : results.slice(current * 6, current * 6 + 6);
  return (
    <section ref={top} className="wrap section" id="Episodes">
      <div className="libraryHead">
        <h2>
          Episode Library<span>.</span>
        </h2>
        <div className="libraryTools">
          <label className="search">
            <Search size={19} />
            <input
              type="search"
              aria-label="Search episodes"
              placeholder="Search guests or topics"
              value={query}
              onChange={(e) => {
                search(e.target.value);
                reset();
              }}
            />
          </label>
          <select
            aria-label="Browse episodes"
            value={order}
            onChange={(e) => {
              sort(e.target.value);
              reset();
            }}
          >
            {["Latest", "Most viewed", "Saved"].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
      </div>
      <Tabs
        id="topics"
        items={topics}
        active={topic}
        choose={(i) => {
          filter(i);
          reset();
        }}
      />
      <div className="episodes">
        {visible.map((e, i) => (
          <motion.article
            key={e.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "80px" }}
            transition={{ ...timing, delay: (i % 3) * 0.035 }}
          >
            <button className="openEp text-left" onClick={() => set(e)}>
              <div className="thumb">
                <img loading="lazy" src={"/" + e.id + ".jpg"} alt="" />
                <time>{e.duration}</time>
                <Play fill="white" />
              </div>
              <small>
                {e.num
                  ? "EP " + e.num + " · "
                  : e === episodes[0]
                    ? "Latest · "
                    : ""}
                {topics[e.category]}
              </small>
              <h3>{e.guest}</h3>
              <p>{e.role}</p>
              <footer>
                {date(e)} · {e.views} views
              </footer>
            </button>
            <button
              className="save"
              aria-pressed={saved.includes(e.id)}
              aria-label={
                (saved.includes(e.id) ? "Unsave " : "Save ") + e.guest
              }
              onClick={() => save(e.id)}
            >
              <Bookmark
                size={17}
                fill={saved.includes(e.id) ? "currentColor" : "none"}
              />
            </button>
          </motion.article>
        ))}
      </div>
      {!results.length ? (
        <p role="status">
          {order === "Saved" && !saved.length
            ? "Use the bookmark on an episode to save it here."
            : "No matching episodes."}{" "}
          <button
            className="underline"
            onClick={() => {
              reset();
              search("");
              filter(0);
              sort("Latest");
            }}
          >
            Clear filters
          </button>
        </p>
      ) : (
        pages > 1 && (
          <nav className="pages" aria-label="Episode pages">
            {!all && (
              <>
                <button
                  disabled={!current}
                  onClick={() => changePage(current - 1)}
                >
                  Previous
                </button>
                {Array.from({ length: pages }, (_, i) => (
                  <button
                    key={i}
                    aria-current={current === i ? "page" : undefined}
                    onClick={() => changePage(i)}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  disabled={current === pages - 1}
                  onClick={() => changePage(current + 1)}
                >
                  Next
                </button>
              </>
            )}
            <button
              className="all"
              onClick={() => {
                if (all) changePage(0);
                else expand(true);
              }}
            >
              {all ? "Show Less" : "Show All"}
            </button>
          </nav>
        )
      )}
      {selected && <EpisodePopup ep={selected} close={() => set(undefined)} />}
    </section>
  );
}

export default function Raw({ replay }: { replay: () => void }) {
  const [selected, set] = useState<Episode>(),
    latest = episodes[0];
  const [tab, select] = useState("Brand Sponsorship");
  return (
    <main className="raw" id="home" aria-label="Raw Talks With VK">
      <div id="Home" className="border-b border-white/10">
        <Nav
          logo={<Wordmark />}
          links={[
            "About",
            "Episodes",
            "Shows",
            "Raw Fund",
            "Listen",
            "Contact",
          ]}
          action={
            <a
              className="btn subscribe"
              href={youtube + "?sub_confirmation=1"}
              target="_blank"
            >
              <Yt />
              Subscribe
            </a>
          }
        />
      </div>
      <div className="studio">
        <div className="wrap relative">
          <div className="portrait">
            <img src="/vk.jpg" alt="Vamshi Kurapati recording Raw Talks" />
            <button className="latest" onClick={() => set(latest)}>
              <img src={"/" + latest.id + ".jpg"} alt="" />
              <div>
                <small>Latest episode · {date(latest)}</small>
                <b>{latest.guest}</b>
                <time>
                  {latest.duration} · {latest.views} views
                </time>
              </div>
              <Play size={19} fill="currentColor" />
            </button>
          </div>
          <Reveal className="intro relative">
            <div className="kicker">Telugu podcast · Hyderabad</div>
            <h1>
              <Wordmark />
            </h1>
            <p>
              On a mission to build an{" "}
              <strong>intellectual Telugu community.</strong>
            </p>
            <div className="flex gap-3 flex-wrap">
              <a href="#Episodes" className="btn">
                <Play size={17} fill="currentColor" />
                Explore Episodes
              </a>
              <a className="btn outlineBtn" href={spotify} target="_blank">
                <svg width="21" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="12" fill="#1ed760" />
                  <path
                    d="M5 8q8-2 15 1.5M6 12q7-1.8 13 1.5M7 16q6-1.4 10 1"
                    stroke="black"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
                Listen on Spotify
              </a>
            </div>
          </Reveal>
        </div>
      </div>
      <div className="strip">
        <div className="wrap">
          {metrics.slice(0, 4).map(([v, u, name], i) => (
            <div key={name}>
              {
                [
                  <Yt />,
                  <Eye />,
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r=".5" />
                  </svg>,
                  <Mic />,
                ][i]
              }
              <div>
                <strong>
                  <Counter value={v} />
                  {u}
                </strong>
                <small>{name}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
      <AboutRaw />
      <Library selected={selected} set={set} />
      <Formats />
      <a href="https://rawfund.in" id="RawFund" className="fund wrap block">
        <small>Launching soon</small>
        <h2>Raw Fund</h2>Capital · Opportunity · Network · Scale
      </a>
      <Presence />
      <Community />
      <section className="wrap section split" id="Contact">
        <div>
          <h2>
            Get in touch<span>.</span>
          </h2>
          <a href={"mailto:" + email}>{email}</a>
        </div>
        <div>
          <div className="pills">
            {["Brand Sponsorship", "Guest Nomination", "Join the Team"].map(
              (t) => (
                <button
                  key={t}
                  aria-pressed={tab === t}
                  onClick={() => select(t)}
                >
                  {t}
                </button>
              ),
            )}
          </div>
          <Form type={tab} key={tab} />
        </div>
      </section>
      <RawFooter replay={replay} />
    </main>
  );
}
