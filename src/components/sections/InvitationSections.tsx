import Image from "next/image";

import { invitation, type InvitationEvent } from "@/src/content/invitation";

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

  return (
    <>
      <SectionFrame
        id="salam"
        artwork={artwork("salam")}
        eager
        eyebrow="Assalamu'alaikum"
        motion="clouds"
        title="Salam pembuka"
      >
        <p className="lead-copy">{invitation.copy.salam.greeting}</p>
        <p>{invitation.copy.salam.invitation}</p>
      </SectionFrame>

      <SectionFrame
        id="quote"
        artwork={artwork("salam")}
        eyebrow={invitation.copy.quran.reference}
        motion="foreground"
        title="Tentang pertemuan"
      >
        <blockquote>
          <p lang="ar" dir="rtl" className="arabic-copy">{invitation.copy.quran.arabic}</p>
          <p>{invitation.copy.quran.translation}</p>
        </blockquote>
      </SectionFrame>

      <SectionFrame
        id="mempelai"
        artwork={artwork("couple-garden")}
        eyebrow="Dua insan"
        motion="both"
        title="Mempelai"
      >
        <div className="couple-layout">
          <div className="couple-portrait">
            <Image
              alt="Ilustrasi chibi Yushfi dan Winda dalam busana pengantin Jawa Timur"
              height={1672}
              sizes="(max-width: 44rem) 82vw, 28rem"
              src="/images/reference/couple.png"
              width={941}
            />
          </div>
          <div className="couple-names">
            <article>
              <p className="role-label">Putra dari</p>
              <h3>{groom.name}</h3>
              <p>{groom.parents}</p>
            </article>
            <span className="ampersand" aria-hidden="true">&amp;</span>
            <article>
              <p className="role-label">Putri dari</p>
              <h3>{bride.name}</h3>
              <p>{bride.parents}</p>
            </article>
          </div>
        </div>
      </SectionFrame>

      <SectionFrame
        id="resepsi"
        artwork={artwork("pendopo")}
        eyebrow="Rangkaian acara"
        motion="foreground"
        title="Akad & resepsi"
      >
        <div className="event-stack">
          <EventDetails event={invitation.events.akad} />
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
        artwork={artwork("evening")}
        eyebrow="Kehadiran & doa"
        motion="clouds"
        title="RSVP dan ucapan selamat"
        tone="dark"
      >
        <p className="lead-copy">Kehadiran dan doa terbaik Anda akan menjadi kebahagiaan bagi kami.</p>
        <p>Form konfirmasi kehadiran dan ucapan selamat akan tersedia di sini.</p>
      </SectionFrame>

      <SectionFrame
        id="gift"
        artwork={artwork("evening")}
        eyebrow="Tanda kasih"
        motion="foreground"
        title="Kirimkan doa atau hadiah"
        tone="dark"
      >
        <p>Doa restu Anda sudah lebih dari cukup. Bagi yang berkenan mengirimkan tanda kasih, berikut detailnya.</p>
        <div className="gift-stack">
          {invitation.gifts.accounts.map((account) => (
            <article key={account.accountNumber} className="gift-account">
              <p>{account.bank}</p>
              <strong>{account.accountNumber}</strong>
              <span>a.n. {account.accountName}</span>
            </article>
          ))}
        </div>
        <p className="shipping-address"><strong>Alamat pengiriman kado</strong>{invitation.gifts.shippingAddress}</p>
      </SectionFrame>

      <SectionFrame
        id="terima-kasih"
        artwork={artwork("closing")}
        eyebrow="Matur nuwun"
        motion="both"
        title="Terima kasih"
        tone="dark"
      >
        <p lang="ar" dir="rtl" className="arabic-copy prayer-copy">{invitation.copy.closing.prayerArabic}</p>
        <p>{invitation.copy.closing.prayerMeaning}</p>
        <p className="lead-copy">{invitation.copy.closing.thanks}</p>
      </SectionFrame>
    </>
  );
}
