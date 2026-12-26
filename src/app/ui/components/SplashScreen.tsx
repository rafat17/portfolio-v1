"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import classNames from "classnames";

// "RA monogram" intro (styles: .splash-* in globals.css). Rendered once from the root
// layout so it plays straight through while the page streams in underneath.
//
// Timeline, from first paint:
//   0 – 2.45s  arc sweeps around "RA" while the letters ink in
//   then       once the page has also finished loading: the mark shrinks away,
//              the curtain lifts and the hero rises in, then this unmounts
const INTRO_MS = 2450;
const REDUCED_INTRO_MS = 1000;
// How long the exit runs before the curtain is removed / the hero reveal ends
const CURTAIN_EXIT_MS = 1100; // mark out 0.45s; curtain lift starts at 0.3s for 0.8s
// Navbar, heading, subtitle, strip appear from 0.7s, 0.15s apart, 0.7s each:
// the last ends at 1.85s
const REVEAL_DONE_MS = 1900;
const REDUCED_CURTAIN_EXIT_MS = 600;
const REDUCED_REVEAL_DONE_MS = 1000; // last part: 0.54s + 0.4s
// Don't hold the curtain forever if something on the page never finishes loading
const MAX_WAIT_MS = 6000;

type Phase = "intro" | "exit" | "gone";

const SplashScreen = () => {
  // Only on the homepage, not the Sanity Studio or other routes
  const isHome = usePathname() === "/";
  const [phase, setPhase] = useState<Phase>(isHome ? "intro" : "gone");

  useEffect(() => {
    if (!isHome) return;

    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];
    let cancelled = false;

    root.dataset.splash = "on";
    root.style.overflow = "hidden";
    // Start on the hero; "instant" so the page's smooth scrolling doesn't animate it
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    // The CSS animations started at first paint, not at hydration
    const paintedAt =
      performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? 0;
    const introLeft = Math.max(
      0,
      paintedAt + (reduced ? REDUCED_INTRO_MS : INTRO_MS) - performance.now()
    );

    const introPlayed = new Promise<void>((resolve) => {
      timers.push(window.setTimeout(resolve, introLeft));
    });
    const pageLoaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") return resolve();
      window.addEventListener("load", () => resolve(), { once: true });
      timers.push(window.setTimeout(resolve, MAX_WAIT_MS));
    });

    Promise.all([introPlayed, pageLoaded]).then(() => {
      if (cancelled) return;
      // Late-loading content can't have moved the page while the curtain was down
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      root.dataset.splash = "exit";
      setPhase("exit");
      timers.push(
        window.setTimeout(() => {
          setPhase("gone");
          root.style.overflow = "";
        }, reduced ? REDUCED_CURTAIN_EXIT_MS : CURTAIN_EXIT_MS),
        window.setTimeout(() => {
          delete root.dataset.splash;
        }, reduced ? REDUCED_REVEAL_DONE_MS : REVEAL_DONE_MS)
      );
    });

    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
      delete root.dataset.splash;
      root.style.overflow = "";
    };
  }, [isHome]);

  if (phase === "gone") return null;

  return (
    <>
      {/* Without JavaScript nothing would lift the curtain, so don't show it */}
      <noscript>
        <style>{`#splash-screen{display:none}`}</style>
      </noscript>
      <div
        id="splash-screen"
        role="status"
        aria-label="Loading"
        className={classNames("splash-curtain", {
          "is-exiting": phase === "exit",
        })}
      >
        <div className="splash-mark">
          <div className="splash-monogram">
            <svg className="splash-arc" viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="100" cy="100" r="88" />
            </svg>
            <svg className="splash-sweep" viewBox="0 0 200 200" aria-hidden="true">
              <text
                className="splash-letters"
                x="100"
                y="102"
                textAnchor="middle"
                dominantBaseline="middle"
              >
                RA
              </text>
            </svg>
          </div>
        </div>
      </div>
    </>
  );
};

export default SplashScreen;
