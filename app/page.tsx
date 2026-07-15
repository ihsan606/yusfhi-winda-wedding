import { extractGuestParam } from "@/src/lib/guest-name";
import { invitation } from "@/src/content/invitation";
import { InvitationSections } from "@/src/components/sections/InvitationSections";
import { OpeningGate } from "@/src/components/opening/OpeningGate";
import { SectionNavigation } from "@/src/components/navigation/SectionNavigation";
import { AudioPlayerProvider } from "@/src/components/audio/AudioPlayerProvider";
import { SongToggle } from "@/src/components/audio/SongToggle";
import Image from "next/image";

type HomePageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const query = await searchParams;
  const guestName = extractGuestParam(query.to);

  return (
    <main className="invitation-page">
      <AudioPlayerProvider audioFile={invitation.song.audioFile}>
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
            <noscript>
              <a className="opening__jump" href="#salam">Buka undangan</a>
            </noscript>
          </div>
        </section>
        <InvitationSections />
        <SectionNavigation />
        <SongToggle />
      </AudioPlayerProvider>
    </main>
  );
}
