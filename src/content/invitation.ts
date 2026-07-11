export type VenueId = "bride-home" | "groom-home";

export type Person = {
  readonly name: string;
  readonly parents: string;
};

export type InvitationEvent = {
  readonly title: string;
  readonly dateLabel: string;
  readonly timeLabel: string;
  readonly startsAt: string;
  readonly endsAt: string | null;
  readonly endLabel?: string;
  readonly venueId: VenueId;
};

export type Venue = {
  readonly name: string;
  readonly address: string;
  readonly mapUrl: string;
};

export type GiftAccount = {
  readonly bank: string;
  readonly accountNumber: string;
  readonly accountName: string;
};

export type MenuItem = {
  readonly id: string;
  readonly label: string;
};

export type InvitationContent = {
  readonly couple: {
    readonly groom: Person;
    readonly bride: Person;
  };
  readonly timezone: "Asia/Jakarta";
  readonly events: {
    readonly akad: InvitationEvent;
    readonly reception: InvitationEvent;
    readonly ngunduhMantu: InvitationEvent;
  };
  readonly venues: Readonly<Record<VenueId, Venue>>;
  readonly gifts: {
    readonly accounts: readonly GiftAccount[];
    readonly shippingAddress: string;
  };
  readonly song: {
    readonly title: string;
    readonly artists: string;
    readonly audioFile: string | null;
  };
  readonly menu: readonly MenuItem[];
  readonly copy: {
    readonly salam: {
      readonly greeting: string;
      readonly invitation: string;
    };
    readonly quran: {
      readonly reference: string;
      readonly arabic: string;
      readonly translation: string;
    };
    readonly closing: {
      readonly prayerArabic: string;
      readonly prayerMeaning: string;
      readonly thanks: string;
    };
  };
};

export const invitation = {
  couple: {
    groom: {
      name: "Yushfi Nidaul Khoiri Erisyah Putra",
      parents: "Bapak Ismun dan Ibu Eny Rahmawati",
    },
    bride: {
      name: "Winda Kusuma Ayu",
      parents: "Bapak Imam Basori dan Ibu Suprihatin",
    },
  },
  timezone: "Asia/Jakarta",
  events: {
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
      timeLabel: "12.00 WIB - selesai",
      startsAt: "2026-08-02T12:00:00+07:00",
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
  },
  venues: {
    "bride-home": {
      name: "Rumah Mempelai Wanita",
      address: "Ds. Kalipucung, RT 01/RW 04, Kec. Sanankulon, Kab. Blitar",
      mapUrl: "https://maps.app.goo.gl/Km2ajgqAmCk6iRQk8",
    },
    "groom-home": {
      name: "Rumah Mempelai Pria",
      address: "Tlogo, Ds. Duri, RT 02/RW 01, Kec. Slahung, Kab. Ponorogo",
      mapUrl: "https://maps.app.goo.gl/Lk1iaDbicXWCdTA76",
    },
  },
  gifts: {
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
  },
  song: {
    title: "Bermuara",
    artists: "Rizky Febian dan Mahalini",
    audioFile: null,
  },
  menu: [
    { id: "opening", label: "Opening" },
    { id: "salam", label: "Salam" },
    { id: "quote", label: "Quote" },
    { id: "mempelai", label: "Mempelai" },
    { id: "resepsi", label: "Resepsi" },
    { id: "map", label: "Map" },
    { id: "ngunduh-mantu", label: "Ngunduh Mantu" },
    { id: "rsvp", label: "RSVP" },
    { id: "gift", label: "Gift" },
    { id: "terima-kasih", label: "Terima Kasih" },
  ],
  copy: {
    salam: {
      greeting: "Assalamu'alaikum warahmatullahi wabarakatuh.",
      invitation:
        "Dengan memohon rahmat dan rida Allah SWT, tanpa mengurangi rasa hormat, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri rangkaian pernikahan putra-putri kami.",
    },
    quran: {
      reference: "QS. Ar-Rum: 21",
      arabic:
        "وَمِنْ اٰيٰتِهٖٓ اَنْ خَلَقَ لَكُمْ مِّنْ اَنْفُسِكُمْ اَزْوَاجًا لِّتَسْكُنُوْٓا اِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَّوَدَّةً وَّرَحْمَةًۗ اِنَّ فِيْ ذٰلِكَ لَاٰيٰتٍ لِّقَوْمٍ يَّتَفَكَّرُوْنَ",
      translation:
        "Di antara tanda-tanda (kebesaran)-Nya ialah bahwa Dia menciptakan pasangan-pasangan untukmu dari (jenis) dirimu sendiri agar kamu merasa tenteram kepadanya. Dia menjadikan di antaramu rasa cinta dan kasih sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.",
    },
    closing: {
      prayerArabic:
        "بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
      prayerMeaning:
        "Semoga Allah memberi keberkahan kepadamu dan atasmu serta mengumpulkan kalian berdua dalam kebaikan.",
      thanks:
        "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu. Matur nuwun.",
    },
  },
} as const satisfies InvitationContent;
