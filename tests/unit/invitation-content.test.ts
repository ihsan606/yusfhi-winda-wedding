import { describe, expect, test } from "vitest";

import { invitation } from "@/src/content/invitation";

describe("invitation content", () => {
  test("preserves the couple and parent names exactly", () => {
    expect(invitation.couple).toStrictEqual({
      groom: {
        name: "Yushfi Nidaul Khoiri Erisyah Putra",
        parents: "Bapak Ismun dan Ibu Eny Rahmawati",
      },
      bride: {
        name: "Winda Kusuma Ayu",
        parents: "Bapak Imam Basori dan Ibu Suprihatin",
      },
    });
  });

  test("preserves the timezone and event details exactly", () => {
    expect(invitation.timezone).toBe("Asia/Jakarta");
    expect(invitation.events).toStrictEqual({
      akad: {
        title: "Akad",
        dateLabel: "Ahad, 2 Agustus 2026",
        timeLabel: "07.00 WIB",
        startsAt: "2026-08-02T07:00:00+07:00",
        endsAt: null,
        venueId: "bride-home",
      },
      reception: {
        title: "Resepsi",
        dateLabel: "Ahad, 2 Agustus 2026",
        timeLabel: "13.00 WIB - selesai",
        startsAt: "2026-08-02T13:00:00+07:00",
        endsAt: null,
        endLabel: "Selesai",
        venueId: "bride-home",
      },
      ngunduhMantu: {
        title: "Ngunduh Mantu",
        dateLabel: "Ahad, 16 Agustus 2026",
        timeLabel: "10.00 WIB - selesai",
        startsAt: "2026-08-16T10:00:00+07:00",
        endsAt: null,
        endLabel: "Selesai",
        venueId: "groom-home",
      },
    });
    expect(Object.keys(invitation.events.akad)).not.toContain("endLabel");
  });

  test("preserves both venues and map links exactly", () => {
    expect(invitation.venues).toStrictEqual({
      "bride-home": {
        name: "Rumah Mempelai Wanita",
        address:
          "Ds. Kalipucung, RT 01/RW 04, Kec. Sanankulon, Kab. Blitar",
        mapUrl: "https://maps.app.goo.gl/Km2ajgqAmCk6iRQk8",
      },
      "groom-home": {
        name: "Rumah Mempelai Pria",
        address:
          "Tlogo, Ds. Duri, RT 02/RW 01, Kec. Slahung, Kab. Ponorogo",
        mapUrl: "https://maps.app.goo.gl/Lk1iaDbicXWCdTA76",
      },
    });
  });

  test("preserves gift accounts and shipping address exactly", () => {
    expect(invitation.gifts).toStrictEqual({
      accounts: [
        {
          bank: "BRI",
          accountNumber: "307901026072534",
          accountName: "Winda Kusuma Ayu",
        },
        {
          bank: "BRI",
          accountNumber: "811401004521536",
          accountName: "Yushfi Nidaul Khoiri Erisyah Putra",
        },
      ],
      shippingAddress:
        "Jl. Raya Solo - Yogyakarta Km 11.5, RT/RW 05/02 Cupuwatu I, Purwomartani, Kec. Kalasan, Kabupaten Sleman, Daerah Istimewa Yogyakarta 55571, Indonesia.",
    });
  });

  test("records requested song metadata with the provided audio file", () => {
    expect(invitation.song).toStrictEqual({
      title: "Bermuara",
      artists: "Rizky Febian dan Mahalini",
      audioFile: "/assets/song.mp3",
    });
  });

  test("contains exactly the eleven approved menu entries", () => {
    expect(invitation.menu).toStrictEqual([
      { id: "opening", label: "Opening" },
      { id: "salam", label: "Salam" },
      { id: "quote", label: "Quote" },
      { id: "mempelai", label: "Mempelai" },
      { id: "countdown", label: "Countdown" },
      { id: "akad", label: "Akad" },
      { id: "resepsi", label: "Resepsi" },
      { id: "ngunduh-mantu", label: "Ngunduh Mantu" },
      { id: "rsvp", label: "RSVP" },
      { id: "gift", label: "Gift" },
      { id: "terima-kasih", label: "Terima Kasih" },
    ]);
  });

  test("preserves the approved salam copy exactly", () => {
    expect(invitation.copy.salam).toStrictEqual({
      greeting: "Assalamu'alaikum warahmatullahi wabarakatuh.",
      invitation:
        "Dengan memohon rahmat dan rida Allah SWT, tanpa mengurangi rasa hormat, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri rangkaian pernikahan putra-putri kami.",
    });
  });

  test("preserves QS Ar-Rum 21 and its approved translation exactly", () => {
    expect(invitation.copy.quran).toStrictEqual({
      reference: "QS. Ar-Rum: 21",
      arabic:
        "وَمِنْ اٰيٰتِهٖٓ اَنْ خَلَقَ لَكُمْ مِّنْ اَنْفُسِكُمْ اَزْوَاجًا لِّتَسْكُنُوْٓا اِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَّوَدَّةً وَّرَحْمَةًۗ اِنَّ فِيْ ذٰلِكَ لَاٰيٰتٍ لِّقَوْمٍ يَّتَفَكَّرُوْنَ",
      translation:
        "Di antara tanda-tanda (kebesaran)-Nya ialah bahwa Dia menciptakan pasangan-pasangan untukmu dari (jenis) dirimu sendiri agar kamu merasa tenteram kepadanya. Dia menjadikan di antaramu rasa cinta dan kasih sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.",
    });
  });

  test("preserves the closing prayer and thank-you copy exactly", () => {
    expect(invitation.copy.closing).toStrictEqual({
      prayerArabic:
        "بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
      prayerMeaning:
        "Semoga Allah memberi keberkahan kepadamu dan atasmu serta mengumpulkan kalian berdua dalam kebaikan.",
      thanks:
        "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu. Matur nuwun.",
    });
  });
});
