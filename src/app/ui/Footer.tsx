import classNames from "classnames";

export const GITHUB_URL = "https://github.com/rafat17";
export const LINKEDIN_URL = "https://www.linkedin.com/in/rafatul-alam";

// Official GitHub mark (filled)
export const GitHubIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
  </svg>
);

// Official LinkedIn "in" mark (filled)
export const LinkedInIcon = () => (
  <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
  </svg>
);

interface ISocialLink {
  href: string;
  label: string;
  // Brand colours shown on hover / keyboard focus
  brandClassName: string;
  children: React.ReactNode;
}

// Round, icon-only link; the name is read out by screen readers and shown as a tooltip.
// On hover it takes on the platform's own logo colours.
export const SocialLink = ({ href, label, brandClassName, children }: ISocialLink) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`${label} (opens in a new tab)`}
    title={label}
    className={classNames(
      "w-11 h-11 inline-flex items-center justify-center rounded-full border border-line text-foreground transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
      brandClassName
    )}
  >
    {children}
  </a>
);

// GitHub's logo is monochrome: a dark badge with a light mark (flips in dark mode).
// LinkedIn's is its blue with a white "in".
export const GITHUB_HOVER =
  "hover:bg-foreground hover:border-foreground hover:text-background focus-visible:bg-foreground focus-visible:border-foreground focus-visible:text-background";
export const LINKEDIN_HOVER =
  "hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:text-white focus-visible:bg-[#0A66C2] focus-visible:border-[#0A66C2] focus-visible:text-white";

// First line: "Connect with me" with the icon links on the left, "Back to top" on the right.
// Second line: the credit, centred.
const Footer = () => (
  <footer className="w-full max-w-5xl mx-auto px-4 pt-10 pb-12 flex flex-col gap-6 text-sm text-muted">
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        {/* Same style as the hero's "→ Growing into full-stack" */}
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
          <span id="footer-socials">Connect with me</span>
          {/* Same nudge as the hero's arrow */}
          <span aria-hidden="true" className="inline-block motion-safe:animate-nudge-x">
            &rarr;
          </span>
        </span>
        <nav aria-labelledby="footer-socials" className="flex gap-2">
          <SocialLink href={GITHUB_URL} label="GitHub" brandClassName={GITHUB_HOVER}>
            <GitHubIcon />
          </SocialLink>
          <SocialLink href={LINKEDIN_URL} label="LinkedIn" brandClassName={LINKEDIN_HOVER}>
            <LinkedInIcon />
          </SocialLink>
        </nav>
      </div>
      {/* Still until hovered or focused with the keyboard; then the label and arrow
          turn red and the arrow nudges up with the same rhythm as the hero's arrow */}
      <a
        href="#home"
        className="group min-h-11 inline-flex items-center gap-1 text-xs font-semibold text-muted transition-colors hover:text-accent focus-visible:text-accent"
      >
        Back to top
        <span
          aria-hidden="true"
          className="inline-block motion-safe:group-hover:animate-nudge-y motion-safe:group-focus-visible:animate-nudge-y"
        >
          &uarr;
        </span>
      </a>
    </div>
    <p className="text-center font-semibold">Designed &amp; built by Rafatul Alam</p>
  </footer>
);

export default Footer;
