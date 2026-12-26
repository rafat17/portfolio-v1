"use client";

import Button from "./Button";

interface IResumeButton {
  className?: string;
  downloadUrl?: string;
  // Button text; the desktop nav keeps the short "Resume"
  label?: string;
}

const ResumeButton = ({
  className,
  downloadUrl,
  label = "Resume",
}: IResumeButton) => {
  return (
    <Button className={className} href={downloadUrl} prefetch={false}>
      <span>{label}</span>
      <svg
        className="w-3.5 h-3.5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"
        />
      </svg>
    </Button>
  );
};

export default ResumeButton;
