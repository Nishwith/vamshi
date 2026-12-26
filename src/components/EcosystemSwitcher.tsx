import { NavLink, useLocation } from "react-router-dom";
import { useState } from "react";
import { Info } from "lucide-react";
import { motion } from "framer-motion";
import { Modal } from "./shared";

const sites = [
  ["rawtalks", "rawtalks.in", "Raw Talks"],
  ["vamshi", "vamshikurapati.com", "Vamshi"],
  ["rawnanimous", "Rawnanimous Media", "Rawnanimous"],
  ["swio", "swio.in", "Swio"],
];
export default function Switcher() {
  const [about, set] = useState(false);
  const { pathname } = useLocation();
  return (
    <header
      className="switch sticky top-0 z-40"
      data-site={pathname.split("/")[1]}
    >
      <div className="switchInner wrap">
        <div className="collection">
          <strong>VK</strong>
          <span>Showcase</span>
        </div>
        <nav aria-label="Switch website">
          {sites.map(([url, name, short]) => (
            <NavLink to={"/" + url} key={url} aria-label={name}>
              {({ isActive }) => (
                <>
                  <span>{name}</span>
                  <b>{short}</b>
                  {isActive && (
                    <motion.i
                      layoutId="selectedSite"
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <button aria-label="About This Pitch" onClick={() => set(true)}>
          <Info size={16} />
          <span>About this concept</span>
        </button>
      </div>
      {about && (
        <Modal close={() => set(false)} title="About This Pitch">
          <h2>About this concept</h2>
          <p>
            This unofficial showcase brings together four interactive website
            concepts for Vamshi Kurapati. Each can be customised around his
            team’s content, taste and goals.
          </p>
          <p>
            Figures come from the pitch brief. Episode data and platform
            previews are snapshots. Forms open drafts in your email app or
            WhatsApp.
          </p>
        </Modal>
      )}
    </header>
  );
}
