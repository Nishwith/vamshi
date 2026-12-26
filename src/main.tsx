import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { motion, MotionConfig } from "framer-motion";
import { useLayoutEffect, useCallback, useState } from "react";
import Switcher from "./components/EcosystemSwitcher";
import Raw from "./sites/rawtalks";
import { lazy, Suspense } from "react";
const Founder = lazy(() => import("./sites/vamshi"));
import Agency from "./sites/rawnanimous";
import Swio from "./sites/swio";
import "@fontsource-variable/inter";

import "@fontsource/caveat/500.css";
import "./style.css";
import "./sites.css";
import { Opening } from "./sites/rawtalks/Opening";
import "./opening.css";
function App() {
  const { pathname } = useLocation();
  const [opening, showIntro] = useState(
    () =>
      ["/", "/rawtalks", "/rawtalks/"].includes(pathname) &&
      !window.location.hash &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const endIntro = useCallback(() => showIntro(false), []);
  useLayoutEffect(() => {
    document.title =
      pathname === "/vamshi"
        ? "Vamshi Kurapati"
        : document.querySelector("main")?.getAttribute("aria-label") ||
        "Vamshi Kurapati";
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return (
    <MotionConfig reducedMotion="user">
      {opening && <Opening onEnd={endIntro} />}
      {/* <Switcher /> */}
      <motion.div
        key={pathname}
        initial={{ opacity: 0.5 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes>
          <Route
            path="/rawtalks"
            element={<Raw replay={() => showIntro(true)} />}
          />
          <Route
            path="/vamshi"
            element={
              <Suspense
                fallback={
                  <div style={{ height: "100vh", background: "white" }} />
                }
              >
                <Founder />
              </Suspense>
            }
          />
          <Route path="/rawnanimous" element={<Agency />} />
          <Route path="/swio" element={<Swio />} />
          <Route path="*" element={<Navigate to="/rawtalks" replace />} />
        </Routes>
      </motion.div>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
import "./swio.css";

import "./sites/rawtalks/raw.css";
import "./sites/rawtalks/presence.css";
