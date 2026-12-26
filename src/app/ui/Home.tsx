import { Fragment } from "react";
import { sanityFetch } from "@/sanity/lib/fetch";
import { INTRO_QUERY } from "@/sanity/schemaTypes/queries";
import HeroHighlight from "./components/HeroHighlight";
import HeroLink from "./components/HeroLink";

// Phrase shown semibold in the darker text colour, as in the design, when the
// Sanity description doesn't mark one itself.
const DEFAULT_HIGHLIGHT = "fast and accessible web applications";

// Text wrapped in **double asterisks** in the Sanity description is shown bold,
// e.g. "I build **fast and accessible web applications**". Without any asterisks,
// DEFAULT_HIGHLIGHT is emphasised wherever it appears.
const renderDescription = (text: string) => {
  const marked = text.includes("**")
    ? text
    : text.replace(DEFAULT_HIGHLIGHT, `**${DEFAULT_HIGHLIGHT}**`);
  return marked.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={index} className="font-semibold text-foreground">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    )
  );
};

// Companies in the hero's "I've Worked With" item, linking to their sites
const COMPANIES = [
  { label: "Synesis IT", url: "https://synesisit.com.bd/" },
  { label: "WellDev", url: "https://www.welldev.io/" },
  { label: "PlanetNine", url: "https://www.planetnine.com/" },
];

const Home = async () => {
  const { data } = await sanityFetch({ query: INTRO_QUERY });
  const { header, description } = data;

  return (
    <section id="home" className="relative min-h-svh flex flex-col justify-center pt-24 pb-12">
      <div className="w-full max-w-5xl mx-auto px-4">
        {header && (
          <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-[1.05] tracking-tight">
            {header.replace(/\.$/, "")}
            <span className="text-accent">.</span>
          </h1>
        )}
        {/* One line from 670px up; below that it wraps onto two balanced lines. */}
        {description && (
          <p className="mt-8 text-muted text-[clamp(18px,2vw,22px)] leading-[1.5] max-w-[30rem] text-balance min-[670px]:max-w-none min-[670px]:whitespace-nowrap">
            {renderDescription(description)}
          </p>
        )}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <HeroLink
            label="See my work →"
            href="#projects"
            backgroundColor="bg-accent"
            textColor="text-on-accent"
          />
          <HeroLink
            label="Get in touch"
            href="#contact"
            backgroundColor="bg-transparent"
            textColor="text-foreground"
          />
        </div>
        <dl className="mt-16 pt-6 border-t border-line grid grid-cols-1 sm:grid-cols-3 gap-6">
          <HeroHighlight heading="Building for the web" description="Since 2019" />
          <HeroHighlight
            heading="Focus"
            description="Software Engineer, frontend-first"
          >
            <span className="text-xs font-semibold text-accent">
              <span
                aria-hidden="true"
                // Held still during the intro (globals.css), then nudges 2.5s after
                className="hero-arrow inline-block motion-safe:animate-nudge-x-late"
              >
                &rarr;
              </span>{" "}
              Growing into full-stack
            </span>
          </HeroHighlight>
          <HeroHighlight
            heading="I've Worked With"
            description={COMPANIES.map(({ label, url }, index) => (
              <Fragment key={label}>
                {index > 0 && (
                  <span aria-hidden="true" className="text-muted">
                    {" · "}
                  </span>
                )}
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-accent focus-visible:text-accent"
                >
                  {label}
                </a>
              </Fragment>
            ))}
          />
        </dl>
      </div>
    </section>
  );
};

export default Home;
