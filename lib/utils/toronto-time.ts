const TIME_ZONE = 'America/Toronto';

const formatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
  timeZoneName: 'longOffset',
});

/**
 * Re-expresses an instant as an ISO 8601 string in Toronto local time with its offset
 * ("2026-11-20T23:30:00Z" → "2026-11-20T18:30:00-05:00"). Sanity stores datetimes in UTC, but the
 * site reads the local year/date straight from the string (see buildTimeline), as in the mock data.
 */
export function toTorontoIso(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const parts = Object.fromEntries(formatter.formatToParts(date).map((part) => [part.type, part.value]));
  const offset = parts.timeZoneName === 'GMT' ? '+00:00' : parts.timeZoneName.replace('GMT', '');
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}:${parts.second}${offset}`;
}
