import Link from "next/link";
import { sanityFetch } from "@/sanity/lib/fetch";
import { CAREER_QUERY } from "@/sanity/schemaTypes/queries";
import { IExperienceItem } from "../utilities/interfaces";
import { convertToDateFormat } from "../utilities/helpers";
import ExperienceTabs from "./components/ExperienceTabs";
import SectionHeading from "./components/SectionHeading";

interface IHeading {
  title: string;
}

// Section title in the left column, e.g. "Where I've worked".
const Heading = ({ title }: IHeading) => (
  <SectionHeading title={title} />
);

interface ICompanyDetails {
  position: string;
  company: string;
  companyUrl: string;
  startDate: string;
  endDate: string;
  responsibilities: string[];
}

// The role, company, dates and responsibilities for one job.
const CompanyDetails = ({
  position,
  company,
  companyUrl,
  startDate,
  endDate,
  responsibilities,
}: ICompanyDetails) => (
  <div>
    <div className="flex items-start justify-between gap-4">
      <h3 className="text-[20.5px] leading-snug font-semibold text-foreground">
        {position} <span className="text-accent">@ {company}</span>
      </h3>
      <Link
        className="shrink-0 mt-1 p-1 -m-1 text-accent transition-opacity hover:opacity-70"
        href={companyUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit ${company} (opens in a new tab)`}
        title={`Visit ${company}`}
      >
        <svg
          className="w-[18px] h-[18px]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"
          />
        </svg>
      </Link>
    </div>
    <p className="mt-1 font-mono text-[13.5px] text-muted">
      {startDate} &mdash; {endDate}
    </p>
    <ul className="mt-5 flex flex-col gap-3 text-base text-muted leading-relaxed">
      {responsibilities.map((responsibility, index) => (
        <li
          key={index}
          className="relative pl-5 before:content-[''] before:absolute before:left-1 before:top-[9.5px] before:w-[6px] before:h-[7px] before:bg-accent before:[clip-path:polygon(0_0,100%_50%,0_100%)]"
        >
          {responsibility}
        </li>
      ))}
    </ul>
  </div>
);

interface ICareerItem {
  position: string;
  organization: { label: string; url: string };
  tenure: { from: string; to: string | null };
  responsibilities: string[];
}

const Experience = async () => {
  const { data: career } = await sanityFetch({ query: CAREER_QUERY });

  const sectionTitle = career?.find(
    (item: IExperienceItem) => item.sectionTitle
  )?.sectionTitle;

  const jobs: ICareerItem[] = Array.isArray(career) ? career : [];

  return (
    // At least one screen below the fixed nav, so jumping here from the nav shows
    // nothing of the next section. The content is centred in that screen, so any
    // spare height is split above and below instead of piling up at the bottom.
    // The details area is always as tall as the longest company's, so the height
    // never changes when switching companies.
    <section
      id="experience"
      className="min-h-[calc(100svh-3.5rem)] flex flex-col justify-center py-12 md:py-14"
    >
      <div className="w-full max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] gap-8 md:gap-12">
          {sectionTitle && <Heading title={sectionTitle} />}
          {jobs.length > 0 && (
            <ExperienceTabs
              companies={jobs.map((job) => ({
                heading: job.organization.label,
                startDate: convertToDateFormat(job.tenure.from, "YYYY") ?? "",
                endDate: convertToDateFormat(job.tenure.to, "YYYY") ?? "Present",
              }))}
              panels={jobs.map((job) => (
                <CompanyDetails
                  key={job.organization.label}
                  position={job.position}
                  company={job.organization.label}
                  companyUrl={job.organization.url}
                  startDate={convertToDateFormat(job.tenure.from, "MMM YYYY") ?? ""}
                  endDate={convertToDateFormat(job.tenure.to, "MMM YYYY") ?? "Present"}
                  responsibilities={job.responsibilities}
                />
              ))}
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default Experience;
