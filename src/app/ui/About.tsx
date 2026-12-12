import { sanityFetch } from "@/sanity/lib/live";
import { ABOUT_QUERY, SKILL_GROUPS_QUERY } from "@/sanity/schemaTypes/queries";
import SectionHeading from "./components/SectionHeading";

import { Fragment } from "react";

// One run of text in a Sanity paragraph; `marks` holds "strong" / "em" when that
// run is bold or italic in Sanity Studio
type Span = { text: string; marks?: string[] };

type ItemType = {
  children?: Span[];
};

interface IAbout {
  title: string;
}

// Section title in the left column, e.g. "About me".
const About = ({ title }: IAbout) => (
  <SectionHeading title={title} />
);

// Phrases about where Rafatul has worked, marked up while the About text in Sanity
// has no bold text of its own. Bold a phrase in Sanity Studio to choose instead.
const TENURE_PHRASES = [
  "Dutch-based creative agency",
  "Swiss-based software company",
  "Synesis IT",
];

// Splits plain text so each tenure phrase becomes its own bold span
const markTenurePhrases = (span: Span): Span[] => {
  const pattern = new RegExp(
    `(${TENURE_PHRASES.map((phrase) => phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`
  );
  return span.text
    .split(pattern)
    .filter(Boolean)
    .map((text) => ({ text, marks: TENURE_PHRASES.includes(text) ? ["strong"] : [] }));
};

// A run of text: bold runs get a soft accent highlighter stroke behind them, so the
// places worked at stand out when skimming; italic runs are set in italics.
const TextRun = ({ text, marks = [] }: Span) => {
  if (marks.includes("strong")) {
    return (
      <strong className="font-semibold text-foreground [box-decoration-break:clone] bg-[linear-gradient(transparent_62%,rgb(var(--accent)/0.2)_62%)] px-0.5 -mx-0.5">
        {marks.includes("em") ? <em>{text}</em> : text}
      </strong>
    );
  }
  return marks.includes("em") ? <em>{text}</em> : <>{text}</>;
};

interface IDescription {
  paragraphs: Span[][];
}

// The About text. The first paragraph is a larger lead-in in the main text colour;
// the ones after it are slightly smaller and muted.
const Description = ({ paragraphs }: IDescription) => {
  const hasOwnBold = paragraphs.some((spans) =>
    spans.some((span) => span.marks?.includes("strong"))
  );

  return (
    <div className="space-y-3.5">
      {paragraphs.map((spans, index) => (
        <p
          key={index}
          className={
            index === 0
              ? "text-[17px] leading-[1.6] text-foreground text-pretty"
              : "text-[15.5px] leading-[1.7] text-muted text-pretty"
          }
        >
          {spans
            .flatMap((span) => (hasOwnBold ? [span] : markTenurePhrases(span)))
            .map((span, spanIndex) => (
              <Fragment key={spanIndex}>
                <TextRun text={span.text} marks={span.marks} />
              </Fragment>
            ))}
        </p>
      ))}
    </div>
  );
};

// Line icons shown after each skill group's heading (24×24 paths, drawn with a stroke)
const SKILL_ICONS = {
  // </> brackets
  code: (
    <>
      <path d="m16 18 6-6-6-6" />
      <path d="m8 6-6 6 6 6" />
    </>
  ),
  // Three stacked layers
  layers: (
    <>
      <path d="m12 2 10 5-10 5L2 7z" />
      <path d="m2 12 10 5 10-5" />
      <path d="m2 17 10 5 10-5" />
    </>
  ),
  // Wrench
  wrench: (
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  ),
  // { } curly braces, for programming languages
  braces: (
    <>
      <path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1" />
      <path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" />
    </>
  ),
  // ∞ loop, the build → deploy → monitor cycle of DevOps
  infinity: (
    <path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.33-6 4Z" />
  ),
  // Sparkles, for AI
  sparkles: (
    <>
      <path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0l1.58 6.14a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96l-6.14 1.58a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z" />
      <path d="M20 3v4" />
      <path d="M22 5h-4" />
    </>
  ),
  // Person in a wheelchair, the accessibility symbol
  accessibility: (
    <>
      <circle cx="16" cy="4" r="1" />
      <path d="m18 19 1-7-6 1" />
      <path d="m5 8 3-3 5.5 3-2.36 3.5" />
      <path d="M4.24 14.5a5 5 0 0 0 6.88 6" />
      <path d="M13.76 17.5a5 5 0 0 0-6.88-6" />
    </>
  ),
};

type SkillIcon = keyof typeof SKILL_ICONS;

// Icon picked from the sub-heading's wording, used while a sub-heading is left on
// the default "code" icon in Sanity Studio. The first match wins.
const HEADING_ICONS: [RegExp, SkillIcon][] = [
  [/language/i, "braces"],
  [/devops|deploy|ci\/cd|cloud/i, "infinity"],
  [/\bai\b|machine learning|\bml\b|llm/i, "sparkles"],
  [/accessib|a11y/i, "accessibility"],
];

const pickIcon = (heading: string, icon?: string): SkillIcon => {
  if (icon && icon !== "code" && icon in SKILL_ICONS) return icon as SkillIcon;
  return HEADING_ICONS.find(([pattern]) => pattern.test(heading))?.[1] ?? "code";
};

interface ISkillCard {
  heading: string;
  icon: SkillIcon;
  skills: string[];
}

// One row of the skills list: the sub-heading and its icon on the left, the skills
// as plain text on the right, separated by small accent dots. On phones the skills
// sit under the sub-heading.
const SkillRow = ({ heading, icon, skills }: ISkillCard) => {
  // The last word and the icon are kept together, so a wrapping heading never
  // leaves the icon alone on a line
  const splitAt = heading.lastIndexOf(" ") + 1;
  const leadingWords = heading.slice(0, splitAt);
  const lastWord = heading.slice(splitAt);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-[14.5rem_minmax(0,1fr)] gap-x-6 gap-y-1.5 py-4 md:py-2.5">
      <dt className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-foreground leading-6">
        {leadingWords}
        <span className="whitespace-nowrap">
          {lastWord}
          <svg
            className="inline-block w-3.5 h-3.5 ml-2 align-[-0.15em] text-accent"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {SKILL_ICONS[icon]}
          </svg>
        </span>
      </dt>
      <dd className="overflow-hidden">
        {/* Every skill has a dot before it; the list is shifted left by one dot's
            space and clipped here, so the dot starting each line is hidden. */}
        <ul className="-ml-5 flex flex-wrap gap-y-1 text-[15px] leading-6 text-muted">
          {skills.map((skill) => (
            <li
              key={skill}
              className="relative pl-5 before:content-[''] before:absolute before:left-2 before:top-1/2 before:-translate-y-1/2 before:w-1 before:h-1 before:rounded-full before:bg-accent/60"
            >
              {skill}
            </li>
          ))}
        </ul>
      </dd>
    </div>
  );
};

// Fallback rows, used until sub-headings are added to the Skills document in Sanity Studio.
const DEFAULT_SKILL_GROUPS: ISkillCard[] = [
  {
    heading: "Languages",
    icon: "braces",
    skills: ["TypeScript", "JavaScript (ES6+)", "HTML", "CSS", "SASS"],
  },
  {
    heading: "Frameworks",
    icon: "layers",
    skills: ["React.js", "Next.js", "Node.js", "Tailwind CSS"],
  },
  {
    heading: "Testing & tools",
    icon: "wrench",
    skills: ["Jest", "GitHub", "Postman"],
  },
];

export const AboutSection = async () => {
  const [{ data }, { data: skillGroupData }] = await Promise.all([
    sanityFetch({ query: ABOUT_QUERY }),
    sanityFetch({ query: SKILL_GROUPS_QUERY }),
  ]);
  const { description, header } = data;

  // Sub-headings from the Skills document in Sanity; see pickIcon for the icon
  const skillGroups: ISkillCard[] = skillGroupData?.length
    ? skillGroupData.map((group: { heading?: string; icon?: string; skills?: string[] }) => ({
        heading: group.heading ?? "",
        icon: pickIcon(group.heading ?? "", group.icon),
        skills: group.skills ?? [],
      }))
    : [];

  // Each paragraph keeps all its runs of text, with their bold / italic marks
  const paragraphs: Span[][] =
    description
      ?.map((item: ItemType) => (item?.children ?? []).filter((span) => span?.text))
      .filter((spans: Span[]) => spans.length > 0) ?? [];

  return (
    // One screen below the fixed nav (3.5rem), so jumping here from the nav shows
    // only this section. On desktop the spacing is kept tight so the whole section
    // fits on a laptop screen, and it is centred in that screen like Experience.
    <section
      id="about"
      className="min-h-[calc(100svh-3.5rem)] flex flex-col justify-center py-16 md:py-8"
    >
      <div className="w-full max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] gap-8 md:gap-12">
          {header && <About title={header} />}
          <div>
            {paragraphs.length > 0 && <Description paragraphs={paragraphs} />}
            <dl className="mt-8 md:mt-6 border-y border-line divide-y divide-line">
              {skillGroups.map(({ heading, icon, skills }) => (
                <SkillRow key={heading} heading={heading} icon={icon} skills={skills} />
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
