import Image from "next/image";
import type { ReactNode } from "react";

type SectionArtwork = Readonly<{
  mobile: string;
  desktop: string;
}>;

type SectionFrameProps = Readonly<{
  id: string;
  artwork: SectionArtwork;
  eyebrow?: string;
  title?: string;
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
  motion?: "none" | "clouds" | "foreground" | "both";
  eager?: boolean;
}>;

export function SectionFrame({
  id,
  artwork,
  eyebrow,
  title,
  children,
  className = "",
  tone = "light",
  motion = "none",
  eager = false,
}: SectionFrameProps) {
  const headingId = title ? `${id}-title` : undefined;
  const showClouds = motion === "clouds" || motion === "both";
  const showForeground = motion === "foreground" || motion === "both";

  return (
    <section
      id={id}
      className={`section-frame section-frame--${tone} ${className}`}
      aria-labelledby={headingId}
      data-scene={id}
    >
      <picture className="section-frame__picture">
        <source media="(min-width: 48rem)" srcSet={artwork.desktop} />
        {/* Pre-optimized art-directed WebP does not need the Next image proxy. */}
        <img
          alt=""
          className="section-frame__art"
          data-testid={`scene-${id}`}
          decoding="async"
          fetchPriority={eager ? "high" : "auto"}
          loading={eager ? "eager" : "lazy"}
          src={artwork.mobile}
        />
      </picture>
      <div className="section-frame__veil" aria-hidden="true" />
      {showClouds ? (
        <Image
          alt=""
          aria-hidden="true"
          className="section-frame__clouds"
          data-testid="motion-clouds"
          height={512}
          src="/images/generated/clouds@2x.png"
          unoptimized
          width={1024}
        />
      ) : null}
      {showForeground ? (
        <Image
          alt=""
          aria-hidden="true"
          className="section-frame__foreground"
          data-testid="motion-foreground"
          height={864}
          src="/images/generated/foreground@2x.png"
          unoptimized
          width={1536}
        />
      ) : null}
      <div className="section-frame__content">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        {title ? <h2 id={headingId}>{title}</h2> : null}
        {children}
      </div>
    </section>
  );
}
