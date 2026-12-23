export interface WeddingEvent {
  id: string;
  orderLabel: string;
  title: string;
  subtitle: string;
  dateDisplay: string;
  timeDisplay: string;
  startIso: string;
  endIso: string;
  venueName: string;
  address: string;
  city: string;
  dressCode: string;
  dressCodeNote: string;
  description: string;
  mapsUrl: string;
  imageUrl: string;
  imageAlt: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  meta: string;
  imageUrl: string; // Leave empty "" to render botanical cream placeholder frame
  imageAlt: string;
}

export interface WeddingConfig {
  monogram: string;
  groomFirst: string;
  groomFull: string;
  groomFamilyLine: string;
  brideFirst: string;
  brideFull: string;
  brideFamilyLine: string;
  blessingArabic: string;
  blessingTransliteration: string;
  blessingTranslation: string;
  letterSalutation: string;
  letterBody: string;
  letterSignoff: string;
  weddingDateDisplay: string;
  weddingDateShort: string;
  weddingWeekday: string;
  cityDisplay: string;
  // Toggle 'anniversary' (time since 23 Aug 2024) or 'countdown' (future target date)
  countdownMode: 'anniversary' | 'countdown';
  countdownTargetIso: string;
  scratchKeepsakeHeading: string;
  scratchKeepsakeMessage: string;
  whatsappRsvpNumber: string; // Digits only with country code
  rsvpDeadlineDisplay: string;
  heroImageUrl: string;
  heroImageAlt: string;
  events: WeddingEvent[];
  gallery: GalleryPhoto[];
}
