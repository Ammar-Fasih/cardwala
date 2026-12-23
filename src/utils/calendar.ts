import type { WeddingEvent } from '../types';

function toUtcCompact(isoString: string): string {
  const date = new Date(isoString);
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

export function buildGoogleCalendarUrl(event: WeddingEvent, coupleLabel: string): string {
  const start = toUtcCompact(event.startIso);
  const end = toUtcCompact(event.endIso);
  const details = `${event.description}\n\nDress Code: ${event.dressCode}\nGoogle Maps: ${event.mapsUrl}`;

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${event.title} — ${coupleLabel}`,
    dates: `${start}/${end}`,
    details,
    location: `${event.venueName}, ${event.address}, ${event.city}`,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile(event: WeddingEvent, coupleLabel: string): void {
  const start = toUtcCompact(event.startIso);
  const end = toUtcCompact(event.endIso);
  const stamp = toUtcCompact(new Date().toISOString());
  const uid = `${event.id}-${start}@wedding-invitation`;

  const description = `${event.description}\nDress Code: ${event.dressCode}\nMap: ${event.mapsUrl}`;
  const location = `${event.venueName}, ${event.address}, ${event.city}`;

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Royal Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${escapeIcsText(`${event.title} — ${coupleLabel}`)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `LOCATION:${escapeIcsText(location)}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${event.id}-invitation.ics`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
