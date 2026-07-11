import Image from "next/image";
import type { ReactNode } from "react";

type SectionFrameProps = Readonly<{
  id: string;
  eyebrow?: string;
  title?: string;
  children: ReactNode;
  className?: string;
}>;

export function SectionFrame({
  id,
  eyebrow,
  title,
  children,
  className = "",
}: SectionFrameProps) {
  const headingId = title ? `${id}-title` : undefined;

  return (
    <section id={id} className={`section-frame ${className}`} aria-labelledby={headingId}>
      <Image
        aria-hidden="true"
        alt=""
        className="section-frame__art"
        fill
        sizes="100vw"
        src="/assets/section-ornament-backdrop.png"
      />
      <div className="section-frame__content">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        {title ? <h2 id={headingId}>{title}</h2> : null}
        {children}
      </div>
    </section>
  );
}
