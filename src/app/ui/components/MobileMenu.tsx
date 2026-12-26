"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useBodyScrollLock } from "@/app/utilities/hook";
import { linkItemType } from "@/app/utilities/types";
import ResumeButton from "./ResumeButton";
import { HamburgerIconButton, MobileNavMenu } from ".";
import ThemeToggle from "./ThemeToggle";

const pageLinks: linkItemType[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

// Same width as Tailwind's `md`, where the desktop links take over
const DESKTOP_QUERY = "(min-width: 768px)";

interface IMobileMenu {
  resumeDownloadUrl: string;
  label1?: string;
  label2?: string;
}

const CloseIcon = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M6 18 18 6M6 6l12 12"
    />
  </svg>
);

const ArrowIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M5 12h14M13 6l6 6-6 6"
    />
  </svg>
);

// Full-screen menu below 768px: the nav bar stays in place with a close button,
// the sections are a big list, and the resume button sits at the bottom.
const MobileMenu = ({ resumeDownloadUrl, label1, label2 }: IMobileMenu) => {
  const [isOpen, setIsOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const handleOnClose = () => setIsOpen(false);
  const handleOnOpen = () => setIsOpen(true);

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    // Close with Escape, or when the window grows wide enough for the desktop nav
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onResize = () => {
      if (desktop.matches) setIsOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
      document.getElementById("menu-button")?.focus();
    };
  }, [isOpen]);

  return (
    <>
      <HamburgerIconButton onClick={handleOnOpen} />
      {isOpen && (
        <MobileNavMenu>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="md:hidden fixed inset-0 z-50 flex flex-col bg-background/90 backdrop-blur-md motion-safe:animate-fade-in"
          >
            {/* Top bar: lines up with the nav bar underneath */}
            <div className="border-b border-line/60">
              <div className="px-4 h-14 flex items-center justify-between">
                <a
                  href="#home"
                  onClick={handleOnClose}
                  className="font-mono text-base font-semibold tracking-tight text-foreground"
                >
                  <span>{label1}</span>
                  <span className="text-accent">{label2}</span>
                </a>
                <div className="flex items-center gap-2">
                  <ThemeToggle />
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={handleOnClose}
                    aria-label="Close menu"
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-foreground text-background transition-colors duration-300 ease-out hover:bg-accent hover:text-on-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <CloseIcon />
                  </button>
                </div>
              </div>
            </div>

            {/* Sections */}
            <nav
              aria-label="Sections"
              className="flex-1 overflow-y-auto px-4 pt-6"
            >
              <ul className="flex flex-col">
                {pageLinks.map(({ label, href = "#" }: linkItemType, index) => (
                  <li
                    key={href}
                    className="border-b border-line motion-safe:animate-menu-item"
                    style={{ animationDelay: `${60 + index * 50}ms` }}
                  >
                    <Link
                      href={href}
                      onClick={handleOnClose}
                      className="group flex items-center gap-4 min-h-[60px] py-3 text-foreground transition-colors duration-300 ease-out hover:text-accent focus-visible:text-accent focus-visible:outline-none"
                    >
                      <span className="flex-1 text-2xl font-semibold tracking-tight">
                        {label}
                      </span>
                      <span className="text-muted transition-[color,transform] duration-300 ease-out group-hover:translate-x-1 group-hover:text-accent group-focus-visible:text-accent">
                        <ArrowIcon />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Resume */}
            <div
              className="px-4 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] flex flex-col gap-5 motion-safe:animate-menu-item"
              style={{ animationDelay: `${60 + pageLinks.length * 50}ms` }}
            >
              {resumeDownloadUrl && (
                <ResumeButton
                  downloadUrl="/resume.pdf"
                  label="Download my resume"
                  className="w-full min-h-12 inline-flex items-center justify-center gap-2 rounded-md bg-foreground text-background text-base font-semibold transition-colors duration-300 ease-out hover:bg-accent hover:text-on-accent"
                />
              )}
            </div>
          </div>
        </MobileNavMenu>
      )}
    </>
  );
};

export default MobileMenu;
