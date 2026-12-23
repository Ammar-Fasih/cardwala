import heroCourtyardImg from '../../assets/images/hero_courtyard_stage_1798036934263.jpg';
import ogBackdropImg from '../../assets/images/og_wedding_preview_1798036934252.jpg';
import mehndiImg from '../../assets/images/event_mehndi_art_1798036934631.jpg';
import baraatImg from '../../assets/images/event_baraat_art_1798036934815.jpg';
import walimaImg from '../../assets/images/event_walima_art_1798036935333.jpg';
import coupleArchImg from '../../assets/images/gallery_couple_archway_1798037557493.jpg';
import coupleHandsImg from '../../assets/images/gallery_henna_hands_1798037556296.jpg';

export interface RoyalEvent {
  id: string;
  orderLabel: string;
  title: string;
  subtitle: string;
  accent: 'emerald' | 'crimson' | 'sapphire';
  dateDisplay: string;
  timeDisplay: string;
  startIso: string;
  endIso: string;
  venueName: string;
  address: string;
  city: string;
  dressCodeShort: string;
  dressCode: string;
  description: string;
  mapsUrl: string;
  imageUrl: string;
  imageAlt: string;
}

export interface RoyalPhoto {
  id: string;
  title: string;
  caption: string;
  location: string;
  imageUrl: string;
  imageAlt: string;
}

export const ROYAL_CONFIG = {
  monogram: 'A & A',
  groomFirst: 'Ammar',
  groomFull: 'Ammar Fasih Hanif',
  groomParents: 'Son of Hanif Family',
  brideFirst: 'Adina',
  brideFull: 'Adina Jujara',
  brideParents: 'Daughter of Jujara Family',
  blessingArabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',
  blessingTransliteration: 'Bismillah-ir-Rahman-ir-Rahim',
  blessingTranslation: 'In the name of Allah, the Most Gracious, the Most Merciful',
  invitationLead:
    'Together with their families, we warmly request the honour of your presence and prayers at the wedding celebrations of',
  weddingDateDay: '23',
  weddingDateMonth: 'August',
  weddingDateYear: '2024',
  weddingDateWeekday: 'Friday',
  weddingDateDisplay: 'August 22 – 24, 2024',
  cityDisplay: 'Lahore, Pakistan',
  countdownTargetIso: '2024-08-23T18:30:00+05:00',
  whatsappRsvpNumber: '923001234567',
  rsvpDeadlineDisplay: 'August 10, 2024',
  closingNote:
    'Your presence and heartfelt duas are the greatest blessing as Ammar Fasih Hanif and Adina Jujara celebrate their union together.',
  heroImageUrl: heroCourtyardImg,
  backdropImageUrl: ogBackdropImg,
  events: [
    {
      id: 'mehndi-mayun',
      orderLabel: 'Evening One',
      title: 'Mehndi & Mayun',
      subtitle: 'Henna, Song & Marigolds',
      accent: 'emerald',
      dateDisplay: 'Thursday, 22 August 2024',
      timeDisplay: '7:00 PM – 11:30 PM',
      startIso: '2024-08-22T19:00:00+05:00',
      endIso: '2024-08-22T23:30:00+05:00',
      venueName: 'The Haveli Courtyard',
      address: '14-B Old Canal Lawn, Gulberg III',
      city: 'Lahore',
      dressCodeShort: 'Festive Sharara / Kurta',
      dressCode: 'Marigold, Emerald or Jewel Tones',
      description: 'An evening of fragrant jasmine, vibrant dholki rhythms, henna artistry, and joyful family traditions beneath fairy lights.',
      mapsUrl: 'https://maps.google.com/?q=Gulberg+III+Lahore+Pakistan',
      imageUrl: mehndiImg,
      imageAlt: 'Hammered brass thali with fresh marigold garlands, bangles, henna cone, and glowing diyas',
    },
    {
      id: 'baraat-nikah',
      orderLabel: 'Evening Two',
      title: 'Baraat & Nikah',
      subtitle: 'The Royal Union',
      accent: 'crimson',
      dateDisplay: 'Friday, 23 August 2024',
      timeDisplay: '6:30 PM – 11:00 PM',
      startIso: '2024-08-23T18:30:00+05:00',
      endIso: '2024-08-23T23:00:00+05:00',
      venueName: 'Royal Palm Grand Marquee',
      address: '52 Canal Bank Road',
      city: 'Lahore',
      dressCodeShort: 'Traditional Lehenga / Sherwani',
      dressCode: 'Crimson, Antique Gold & Ivory Formals',
      description: 'Join us for the sacred Nikah ceremony followed by the royal Baraat procession, candlelit dinner, and rukhsati.',
      mapsUrl: 'https://maps.google.com/?q=Royal+Palm+Golf+and+Country+Club+Lahore',
      imageUrl: baraatImg,
      imageAlt: 'Ornate Mughal archway draped with crimson roses, jasmine strings, and hanging brass lanterns',
    },
    {
      id: 'walima-reception',
      orderLabel: 'Evening Three',
      title: 'Walima Reception',
      subtitle: 'Blessings & Banquet',
      accent: 'sapphire',
      dateDisplay: 'Saturday, 24 August 2024',
      timeDisplay: '7:30 PM – 11:00 PM',
      startIso: '2024-08-24T19:30:00+05:00',
      endIso: '2024-08-24T23:00:00+05:00',
      venueName: 'Pearl Continental Ballroom',
      address: 'Shahrah-e-Quaid-e-Azam, The Mall',
      city: 'Lahore',
      dressCodeShort: 'Pastel Formals / Evening Suit',
      dressCode: 'Midnight Navy, Champagne & Soft Pastels',
      description: 'Hosted to celebrate the newlyweds with a candlelit banquet, warm hospitality, and heartfelt blessings from loved ones.',
      mapsUrl: 'https://maps.google.com/?q=Pearl+Continental+Hotel+Lahore',
      imageUrl: walimaImg,
      imageAlt: 'Elegant royal reception banquet table with midnight navy velvet linen, ivory roses, and gold candelabras',
    },
  ] as RoyalEvent[],
  gallery: [
    {
      id: 'archway',
      title: 'Beneath the Archway',
      caption: 'A quiet twilight moment framed by carved sandstone arches, warm brass lanterns, and jasmine garlands.',
      location: 'Royal Courtyard · 2024',
      imageUrl: coupleArchImg,
      imageAlt: 'Couple standing beneath an illuminated Mughal palace archway',
    },
    {
      id: 'henna-vows',
      title: 'Henna & Promises',
      caption: 'Intricate mehndi, heirloom bangles, and hands held steady as two families begin a shared story.',
      location: 'Mehndi Evening · 22 Aug',
      imageUrl: coupleHandsImg,
      imageAlt: 'Close-up of bride and groom holding hands with bridal henna and gold bangles',
    },
    {
      id: 'courtyard-night',
      title: 'Starlit Celebration',
      caption: 'Glowing diyas lining the sandstone steps beneath strings of golden fairy lights and midnight skies.',
      location: 'Nikah Venue · 23 Aug',
      imageUrl: heroCourtyardImg,
      imageAlt: 'Candlelit Mughal courtyard draped with fairy lights and marigold garlands',
    },
    {
      id: 'lantern-walk',
      title: 'Lanterns of Welcome',
      caption: 'Crimson velvet pathways and fragrant roses welcoming dear friends and family to celebrate with us.',
      location: 'Baraat Entrance · Lahore',
      imageUrl: baraatImg,
      imageAlt: 'Grand Mughal archway entrance lined with candles and lanterns',
    },
  ] as RoyalPhoto[],
};
