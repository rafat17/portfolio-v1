"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import classNames from "classnames";

interface ICompanyTab {
  heading: string;
  startDate: string;
  endDate: string;
  // Wiring from ExperienceTabs so the tab can show and change the selection
  id: string;
  panelId: string;
  isActive: boolean;
  onSelect: () => void;
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
  buttonRef: (element: HTMLButtonElement | null) => void;
}

// One entry in the company list, e.g. "Synesis IT PLC / 2024 — Present".
const CompanyTab = ({
  heading,
  startDate,
  endDate,
  id,
  panelId,
  isActive,
  onSelect,
  onKeyDown,
  buttonRef,
}: ICompanyTab) => (
  <button
    ref={buttonRef}
    id={id}
    type="button"
    role="tab"
    aria-selected={isActive}
    aria-controls={panelId}
    tabIndex={isActive ? 0 : -1}
    onClick={onSelect}
    onKeyDown={onKeyDown}
    className={classNames(
      "shrink-0 text-left rounded-md px-3 py-2.5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent",
      { "bg-chip": isActive, "hover:bg-chip/50": !isActive }
    )}
  >
    <span
      className={classNames("block text-base font-semibold", {
        "text-accent": isActive,
        "text-foreground": !isActive,
      })}
    >
      {heading}
    </span>
    <span className="block mt-0.5 font-mono text-[12.5px] text-muted">
      {startDate} &mdash; {endDate}
    </span>
  </button>
);

interface IExperienceTabs {
  companies: { heading: string; startDate: string; endDate: string }[];
  // One details panel per company, in the same order as `companies`
  panels: ReactNode[];
}

// Company list on the left; shows the details panel of the selected company.
const ExperienceTabs = ({ companies, panels }: IExperienceTabs) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Arrow keys move between companies, as in a standard tab list
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const keys: Record<string, number> = {
      ArrowDown: 1,
      ArrowRight: 1,
      ArrowUp: -1,
      ArrowLeft: -1,
    };
    let next: number | null = null;
    if (event.key in keys) {
      next = (activeIndex + keys[event.key] + companies.length) % companies.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = companies.length - 1;
    }
    if (next === null) return;
    event.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-[205px_minmax(0,1fr)] gap-6 md:gap-8">
      <div
        role="tablist"
        aria-label="Companies"
        aria-orientation="vertical"
        className="flex flex-col gap-1"
      >
        {companies.map((company, index) => (
          <CompanyTab
            key={company.heading}
            heading={company.heading}
            startDate={company.startDate}
            endDate={company.endDate}
            id={`experience-tab-${index}`}
            panelId={`experience-panel-${index}`}
            isActive={index === activeIndex}
            onSelect={() => setActiveIndex(index)}
            onKeyDown={handleKeyDown}
            buttonRef={(element) => {
              tabRefs.current[index] = element;
            }}
          />
        ))}
      </div>
      {/* All panels share one grid cell, so this area is always as tall as the
          longest company's details and nothing below moves when switching tabs.
          The unselected ones are `invisible`: hidden from view, screen readers and Tab. */}
      <div className="grid">
        {panels.map((panel, index) => (
          <div
            key={index}
            id={`experience-panel-${index}`}
            role="tabpanel"
            aria-labelledby={`experience-tab-${index}`}
            // The selected panel fades in and rises slightly; the old one hides at once
            className={classNames(
              "[grid-area:1/1] transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none",
              {
                "visible opacity-100 translate-y-0": index === activeIndex,
                "invisible opacity-0 translate-y-1.5": index !== activeIndex,
              }
            )}
          >
            {panel}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExperienceTabs;
