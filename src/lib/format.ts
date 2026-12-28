// Dates in UK time, so a post dated late in the evening keeps its day.
// Month names are spelled out here because Intl's en-GB short form for
// September varies between "Sep" and "Sept" with the ICU version.
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function ukParts(date: Date): { day: string; month: string; year: string } {
  const parts = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'numeric', year: 'numeric', timeZone: 'Europe/London' }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)!.value;
  return { day: get('day'), month: MONTHS[Number(get('month')) - 1], year: get('year') };
}

/** "26 Dec 2026" */
export function formatDate(date: Date): string {
  const { day, month, year } = ukParts(date);
  return `${day} ${month} ${year}`;
}

/** "Feb 2025" */
export function formatMonth(date: Date): string {
  const { month, year } = ukParts(date);
  return `${month} ${year}`;
}
