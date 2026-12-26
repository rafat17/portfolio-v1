import classNames from "classnames";
import { sanityFetch } from "@/sanity/lib/fetch";
import { PROJECTS_QUERY } from "@/sanity/schemaTypes/queries";
import { IProjectItem } from "../utilities/interfaces";
import SectionHeading from "./components/SectionHeading";

// The project shown in the card; falls back to the first project if it's renamed in Sanity
const FEATURED_PROJECT_TITLE = "Sorting Algorithm Visualiser";
// Repo behind the live demo (Sanity only stores the demo URL)
const SOURCE_CODE_URL = "https://github.com/rafat17/SortingAlgorithmVisualiser2.0";

const GlobeIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="9" strokeWidth="2" />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M3 12h18M12 3c2.5 2.7 3.75 5.7 3.75 9S14.5 18.3 12 21c-2.5-2.7-3.75-5.7-3.75-9S9.5 5.7 12 3z"
    />
  </svg>
);

const GitHubIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
  </svg>
);

// Bar heights (%) for the sorting-visualiser illustration; the two at
// HIGHLIGHTED_BARS are drawn in the accent colour, like a pair being compared.
const BAR_HEIGHTS = [
  32, 60, 19, 70, 43, 25, 51, 10, 64, 36, 47, 22, 73, 29, 43, 16, 45, 68, 34,
  11, 58, 39, 23, 49,
];
const HIGHLIGHTED_BARS = [7, 8];

interface IHeading {
  title: string;
}

// Section title in the left column, e.g. "My work".
const Heading = ({ title }: IHeading) => (
  <SectionHeading title={title} />
);

// Decorative bar chart at the top of the card.
const SortingBars = () => (
  <div
    aria-hidden="true"
    className="h-44 md:h-52 bg-chip px-4 pt-8 flex items-end gap-1 md:gap-1.5"
  >
    {BAR_HEIGHTS.map((height, index) => (
      <div
        key={index}
        style={{ height: `${height}%` }}
        className={classNames("flex-1 rounded-t-sm", {
          "bg-accent": HIGHLIGHTED_BARS.includes(index),
          "bg-muted/25": !HIGHLIGHTED_BARS.includes(index),
        })}
      />
    ))}
  </div>
);

interface IFeaturedProject {
  title: string;
  description: string;
  technologies: string[];
  demoUrl: string;
}

// Card with the illustration, project details and links.
const FeaturedProject = ({
  title,
  description,
  technologies,
  demoUrl,
}: IFeaturedProject) => (
  <article className="rounded-xl border border-line overflow-hidden bg-surface">
    <SortingBars />
    <div className="p-6 md:p-7">
      <h3 className="text-xl font-semibold text-foreground">{title}</h3>
      <p className="mt-3 text-muted leading-relaxed max-w-xl">{description}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {technologies.map((technology) => (
          <li
            key={technology}
            className="bg-chip text-chip-foreground text-[12.5px] py-1 px-3 rounded-full"
          >
            {technology}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <a
          href={demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-accent text-on-accent text-sm font-semibold py-2.5 px-4 rounded-md transition hover:-translate-y-0.5 hover:shadow-[0_4px_14px_rgb(var(--accent)/0.35)]"
        >
          <GlobeIcon />
          Website
        </a>
        <a
          href={SOURCE_CODE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
        >
          <GitHubIcon />
          Source code
        </a>
      </div>
    </div>
  </article>
);

export const Projects = async () => {
  const { data: projects } = await sanityFetch({ query: PROJECTS_QUERY });

  const projectList: IProjectItem[] = Array.isArray(projects) ? projects : [];
  const featured =
    projectList.find((project) => project.title === FEATURED_PROJECT_TITLE) ??
    projectList[0];

  return (
    <section
      id="projects"
      // One screen below the fixed nav, like About and Experience
      className="min-h-[calc(100svh-3.5rem)] py-16 md:py-20"
    >
      <div className="w-full max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] gap-8 md:gap-12">
          <Heading title="My work" />
          {featured && (
            <FeaturedProject
              title={featured.title}
              description={featured.description}
              technologies={featured.technologies}
              demoUrl={featured.view.url}
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
