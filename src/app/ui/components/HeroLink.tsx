import classNames from "classnames";

interface IHeroLink {
  label: string;
  href: string;
  // Tailwind classes, e.g. "bg-accent" / "text-on-accent"
  backgroundColor: string;
  textColor: string;
}

// Button-style link used in the hero, e.g. "See my work →" and "Get in touch".
const HeroLink = ({ label, href, backgroundColor, textColor }: IHeroLink) => (
  <a
    href={href}
    className={classNames(
      "inline-flex items-center gap-2 border border-line text-sm font-semibold py-2.5 px-4 rounded-md transition hover:-translate-y-0.5 hover:border-accent",
      backgroundColor,
      textColor
    )}
  >
    {label}
  </a>
);

export default HeroLink;
