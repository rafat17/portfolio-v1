import { sanityFetch } from "@/sanity/lib/fetch";
import Link from "next/link";
import ResumeButton from "./components/ResumeButton";
import MobileMenu from "./components/MobileMenu";
import ThemeToggle from "./components/ThemeToggle";
import {
  HEADER_QUERY,
  LINKS_QUERY,
  RESUME_QUERY,
} from "@/sanity/schemaTypes/queries";
import { linkItemType } from "../utilities/types";

const NavBar = async () => {
  const [headerData, pageLinksData, resumeDocument] = await Promise.all([
    sanityFetch({ query: HEADER_QUERY }),
    sanityFetch({ query: LINKS_QUERY }),
    sanityFetch({ query: RESUME_QUERY }),
  ]);

  const headerDetails = headerData?.data;
  const pageLinks = pageLinksData?.data;
  const resumeDownloadUrl = resumeDocument?.data?.cvFile?.asset?.url;

  return (
    <nav
      id="site-nav"
      className="fixed top-0 w-full z-40 bg-background/80 backdrop-blur-lg border-b border-line/60"
    >
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex justify-between items-center h-14">
          {headerDetails && (
            <a
              href="#home"
              className="font-mono text-base font-semibold tracking-tight text-foreground"
            >
              <span>{headerDetails?.label1}</span>
              <span className="text-accent">{headerDetails?.label2}</span>
            </a>
          )}
          {pageLinks && (
            <div className="hidden md:flex items-center gap-7">
              {pageLinks.map(({ label, url = "#" }: linkItemType) => (
                <Link
                  key={label}
                  href={url}
                  className="text-sm font-semibold text-foreground/80 hover:text-accent transition-colors"
                >
                  {label}
                </Link>
              ))}
              <div className="flex items-center gap-2.5 ml-1">
                {resumeDownloadUrl && (
                  <ResumeButton
                    downloadUrl="/resume.pdf"
                    className="inline-flex items-center gap-1.5 bg-foreground text-background text-xs font-semibold py-2 px-3.5 rounded-md transition-colors hover:bg-accent hover:text-on-accent"
                  />
                )}
                <ThemeToggle />
              </div>
            </div>
          )}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <MobileMenu
              resumeDownloadUrl={resumeDownloadUrl}
              label1={headerDetails?.label1}
              label2={headerDetails?.label2}
            />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
