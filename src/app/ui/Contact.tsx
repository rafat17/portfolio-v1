import { sanityFetch } from "@/sanity/lib/fetch";
import { CONTACT_QUERY } from "@/sanity/schemaTypes/queries";

interface IContactContent {
  label: string;
  heading: string;
  description: string;
}

// Small accent label, large heading and the supporting text.
const ContactContent = ({ label, heading, description }: IContactContent) => (
  <div className="max-w-xl">
    <p className="font-mono text-xs uppercase tracking-[0.12em] text-panel-accent">
      {label}
    </p>
    <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight leading-tight text-panel-foreground">
      {heading}
    </h2>
    {description && (
      <p className="mt-4 text-panel-muted leading-relaxed">{description}</p>
    )}
  </div>
);

interface ISayHiButton {
  email: string;
  label: string;
}

// Button that opens a new email to `email`.
const SayHiButton = ({ email, label }: ISayHiButton) => (
  <a
    href={`mailto:${email}`}
    className="shrink-0 self-center md:ml-auto md:mr-3 md:relative md:right-7 inline-flex items-center justify-center gap-2 bg-panel-accent text-on-panel-accent text-sm font-semibold py-3 px-5 rounded-md transition hover:-translate-y-0.5 hover:shadow-[0_4px_14px_rgb(var(--panel-accent)/0.4)]"
  >
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" strokeWidth="2" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="m3 7 9 6 9-6"
      />
    </svg>
    {label}
  </a>
);

const Contact = async () => {
  const { data: contact } = await sanityFetch({ query: CONTACT_QUERY });
  const { header, description, contactEmail } = contact;

  // Sanity holds one description: its first sentence becomes the big heading,
  // the rest the supporting text.
  const [heading = "", ...rest] = (description ?? "").split(/(?<=[.!?])\s+/);

  return (
    <section
      id="contact"
      className="flex-1 flex flex-col justify-center py-12"
    >
      <div className="w-full max-w-5xl mx-auto px-4">
        <div className="max-w-4xl mx-auto rounded-2xl bg-panel border border-line px-6 py-10 md:px-10 md:py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-8 md:gap-0">
          <ContactContent
            label={header}
            heading={heading}
            description={rest.join(" ")}
          />
          {contactEmail?.email && (
            <SayHiButton
              email={contactEmail.email}
              label={contactEmail.label ?? "Say hi!"}
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
