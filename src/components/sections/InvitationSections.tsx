import { invitation, type InvitationEvent } from "@/src/content/invitation";
import { GiftDetails } from "@/src/components/gift/GiftDetails";
import { RsvpSection } from "@/src/components/rsvp/RsvpSection";

import { MempelaiSequence } from "./MempelaiSequence";
import { SectionFrame } from "./SectionFrame";

const artwork = (name: string) => ({
  mobile: `/images/generated/${name}-mobile.webp`,
  desktop: `/images/generated/${name}-desktop.webp`,
});

function EventDetails({ event }: Readonly<{ event: InvitationEvent }>) {
  const venue = invitation.venues[event.venueId];

  return (
    <article className="event-detail">
      <h3>{event.title === "Akad" ? "Akad Nikah" : event.title}</h3>
      <dl>
        <div>
          <dt>Hari & tanggal</dt>
          <dd>{event.dateLabel}</dd>
        </div>
        <div>
          <dt>Waktu</dt>
          <dd>{event.timeLabel}</dd>
        </div>
        <div>
          <dt>Tempat</dt>
          <dd>{venue.name}</dd>
          <dd>{venue.address}</dd>
        </div>
      </dl>
    </article>
  );
}

export function InvitationSections() {
  const { bride, groom } = invitation.couple;
  const brideVenue = invitation.venues["bride-home"];
  const groomVenue = invitation.venues["groom-home"];
  const rsvpEndpoint = process.env.NEXT_PUBLIC_RSVP_ENDPOINT ?? "";

  return (
    <>
      <SectionFrame
        id="salam"
        artwork={artwork("salam")}
        eager
        hideTitle
        motion="clouds"
        title="Salam pembuka"
        video={invitation.media.salamBackground}
      >
        <div className="copy-panel">
          <p className="lead-copy">{invitation.copy.salam.greeting}</p>
          <p>{invitation.copy.salam.invitation}</p>
        </div>
      </SectionFrame>

      <SectionFrame
        id="quote"
        artwork={artwork("salam")}
        eyebrow={invitation.copy.quran.reference}
        hideTitle
        motion="foreground"
        title="Tentang pertemuan"
        video={invitation.media.quoteBackground}
      >
        <blockquote className="copy-panel">
          <p lang="ar" dir="rtl" className="arabic-copy">{invitation.copy.quran.arabic}</p>
          <p>{invitation.copy.quran.translation}</p>
        </blockquote>
      </SectionFrame>

      <MempelaiSequence bride={bride} groom={groom} media={invitation.media.mempelai} />

      <SectionFrame
        id="akad"
        artwork={artwork("pendopo")}
        eyebrow="Rangkaian acara"
        motion="foreground"
        title="Akad Nikah"
        video={invitation.media.akadBackground}
      >
        <div className="event-stack">
          <EventDetails event={invitation.events.akad} />
        </div>
      </SectionFrame>

      <SectionFrame
        id="resepsi"
        artwork={artwork("pendopo")}
        eyebrow="Rangkaian acara"
        motion="foreground"
        title="Resepsi"
        tone="dark"
        video={invitation.media.resepsiBackground}
      >
        <div className="event-stack">
          <EventDetails event={invitation.events.reception} />
        </div>
      </SectionFrame>

      <SectionFrame
        id="map"
        artwork={artwork("journey")}
        eyebrow="Petunjuk lokasi"
        motion="clouds"
        title="Temukan kami"
      >
        <div className="map-stack">
          <article className="map-place">
            <h3>{brideVenue.name}</h3>
            <p>{brideVenue.address}</p>
            <a href={brideVenue.mapUrl} target="_blank" rel="noreferrer" aria-label={`Buka peta ${brideVenue.name}`}>Buka Google Maps</a>
          </article>
          <article className="map-place">
            <h3>{groomVenue.name}</h3>
            <p>{groomVenue.address}</p>
            <a href={groomVenue.mapUrl} target="_blank" rel="noreferrer" aria-label={`Buka peta ${groomVenue.name}`}>Buka Google Maps</a>
          </article>
        </div>
      </SectionFrame>

      <SectionFrame
        id="ngunduh-mantu"
        artwork={artwork("journey")}
        eyebrow="Rangkaian kedua"
        motion="foreground"
        title="Ngunduh mantu"
      >
        <div className="event-stack"><EventDetails event={invitation.events.ngunduhMantu} /></div>
      </SectionFrame>

      <SectionFrame
        id="rsvp"
        artwork={artwork("rsvp")}
        eyebrow="Kehadiran & doa"
        motion="clouds"
        title="RSVP dan ucapan selamat"
      >
        <RsvpSection endpoint={rsvpEndpoint} />
      </SectionFrame>

      <SectionFrame
        id="gift"
        artwork={artwork("couple-garden")}
        eyebrow="Tanda kasih"
        motion="foreground"
        title="Kirimkan doa atau hadiah"
      >
        <p>Doa restu Anda sudah lebih dari cukup. Bagi yang berkenan mengirimkan tanda kasih, berikut detailnya.</p>
        <GiftDetails />
      </SectionFrame>

      <SectionFrame
        id="terima-kasih"
        artwork={artwork("closing")}
        eyebrow="Matur nuwun"
        motion="both"
        title="Terima kasih"
        tone="dark"
        video={invitation.media.terimaKasihBackground}
      >
        <p lang="ar" dir="rtl" className="arabic-copy prayer-copy">{invitation.copy.closing.prayerArabic}</p>
        <p>{invitation.copy.closing.prayerMeaning}</p>
        <p className="lead-copy">{invitation.copy.closing.thanks}</p>
      </SectionFrame>
    </>
  );
}
