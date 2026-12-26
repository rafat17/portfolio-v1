"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

interface ISectionHeading {
  title: string;
}

// Gap between the end of the longest line and the bar (Tailwind's gap-3.5)
const BAR_GAP_PX = 14;

// Section title in the left column, e.g. "About me", followed by a thin accent bar
// that runs from the top of the capital letters on the first line to the baseline of
// the last line: a cap-height tall on one line, taller when the title wraps.
// The top/bottom insets trim the line box down to that (measured against Inter)
// at both heading sizes: 24px with a 32px line, 30px with a 36px line.
//
// A wrapped heading's box is as wide as its column, not its longest line, so the
// bar is placed by measuring where the longest line actually ends.
const SectionHeading = ({ title }: ISectionHeading) => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [barLeft, setBarLeft] = useState<number | null>(null);

  useLayoutEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;

    const measure = () => {
      const text = heading.firstChild;
      if (!text) return;
      const range = document.createRange();
      range.selectNodeContents(text);
      const lineEnds = Array.from(range.getClientRects()).map((rect) => rect.right);
      if (!lineEnds.length) return;
      const left = heading.getBoundingClientRect().left;
      setBarLeft(Math.max(...lineEnds) - left + BAR_GAP_PX);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(heading);
    // Re-measure once the web font has loaded and changed the text's width
    document.fonts?.ready.then(measure);

    return () => observer.disconnect();
  }, [title]);

  // Grow the bar from nothing to full height the first time the heading scrolls into view
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading || seen) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.6, rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(heading);
    return () => observer.disconnect();
  }, [seen]);

  return (
    <h2
      ref={headingRef}
      className="relative self-start text-2xl md:text-3xl font-bold tracking-tight text-foreground pr-5"
    >
      {title}
      <span
        aria-hidden="true"
        style={barLeft === null ? { visibility: "hidden" } : { left: barLeft }}
        className={`absolute w-[3px] top-[6.5px] bottom-[8px] md:top-[7.1px] md:bottom-[7.1px] rounded-sm bg-accent origin-top transition-transform duration-[1100ms] delay-150 ease-[cubic-bezier(.22,.61,.36,1)] motion-reduce:transition-none ${
          seen ? "scale-y-100" : "scale-y-0"
        }`}
      />
    </h2>
  );
};

export default SectionHeading;
