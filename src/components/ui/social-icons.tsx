import type { SVGProps } from "react";

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M6.5 8.4H3.6V21h2.9V8.4ZM5.05 3A1.72 1.72 0 1 0 5 6.45 1.72 1.72 0 0 0 5.05 3ZM21 13.9c0-3.8-2-5.6-4.7-5.6a4.05 4.05 0 0 0-3.67 2V8.4H9.75V21h2.9v-6.6c0-1.75.33-3.44 2.5-3.44 2.13 0 2.16 2 2.16 3.55V21H21v-7.1Z" />
    </svg>
  );
}
