import type { ReactNode } from "react";

interface IHeroHighlight {
  heading: string;
  // Plain text, or markup such as links
  description: ReactNode;
  children?: ReactNode;
}

// One labelled fact in the strip under the hero, e.g. "Building for the web: Since 2019".
// Must be rendered inside a <dl>. `children` is optional extra content under the description.
const HeroHighlight = ({ heading, description, children }: IHeroHighlight) => (
  <div>
    <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
      {heading}
    </dt>
    <dd className="mt-2 text-sm md:text-base font-semibold text-foreground">
      {description}
    </dd>
    {children && <dd className="mt-1">{children}</dd>}
  </div>
);

export default HeroHighlight;
