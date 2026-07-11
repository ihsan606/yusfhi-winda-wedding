import { extractGuestParam } from "@/src/lib/guest-name";
import { InvitationSections } from "@/src/components/sections/InvitationSections";
import { OpeningGate } from "@/src/components/opening/OpeningGate";
import Image from "next/image";

type HomePageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const query = await searchParams;
  const guestName = extractGuestParam(query.to);

  return (
    <main className="invitation-page">
      <OpeningGate guestName={guestName} />
      <section id="opening" className="opening" aria-label="Opening">
        <Image aria-hidden="true" alt="" className="opening__art" fill priority sizes="100vw" src="/assets/opening-couple-chibi.png" />
        <div className="opening__content">
          <p className="eyebrow">The wedding of</p>
          <h1>Yushfi <span>&amp;</span> Winda</h1>
          <div className="guest-address">
            <p>Yth.</p>
            <p>{guestName}</p>
          </div>
          <a className="opening__jump" href="#salam">Buka undangan</a>
        </div>
      </section>
      <InvitationSections />
    </main>
  );
}
