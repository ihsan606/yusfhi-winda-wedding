"use client";

import { advanceToSection } from "@/src/lib/advance-to-section";

type NextSectionLinkProps = Readonly<{
  targetId: string;
  className?: string;
}>;

export function NextSectionLink({ targetId, className = "" }: NextSectionLinkProps) {
  return (
    <a
      className={`next-section-link ${className}`}
      href={`#${targetId}`}
      onClick={(event) => {
        event.preventDefault();
        advanceToSection(targetId);
      }}
    >
      Selanjutnya
      <span aria-hidden="true"> &darr;</span>
    </a>
  );
}
