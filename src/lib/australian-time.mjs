export const CITIES = [
  ['Sydney', 'Australia/Sydney'], ['Melbourne', 'Australia/Melbourne'],
  ['Brisbane', 'Australia/Brisbane'], ['Adelaide', 'Australia/Adelaide'],
  ['Perth', 'Australia/Perth'], ['Darwin', 'Australia/Darwin'],
  ['Hobart', 'Australia/Hobart'], ['Canberra', 'Australia/Sydney'],
];

function wallTime(timestamp, zone) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
  }).formatToParts(new Date(timestamp));
  const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
  return Date.UTC(+values.year, +values.month - 1, +values.day, +values.hour, +values.minute, +values.second);
}

// Match the requested local clock against the offsets around that date.
// Return both possible instants when the clock repeats at the end of DST.
export function resolveCityTime(date, time, zone, occurrence = 'earlier') {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) {
    throw new Error('Enter a full date and time.');
  }
  const [year, month, day] = date.split('-').map(Number);
  const [hour, minute] = time.split(':').map(Number);
  const wall = Date.UTC(year, month - 1, day, hour, minute);
  if (year < 2000 || year > 2100 || hour > 23 || minute > 59 ||
      new Date(wall).toISOString().slice(0, 16) !== `${date}T${time}`) {
    throw new Error('Enter a valid date between 2000 and 2100.');
  }
  const offsets = new Set();
  for (let step = -36; step <= 36; step += 6) {
    const sample = wall + step * 3600000;
    offsets.add(wallTime(sample, zone) - sample);
  }
  const matches = [...offsets].map(offset => wall - offset)
    .filter(instant => wallTime(instant, zone) === wall).sort((a, b) => a - b);
  if (!matches.length) throw new Error('This local time does not exist because clocks move forward. Choose a time outside the skipped hour.');
  return {
    instant: new Date(occurrence === 'later' ? matches.at(-1) : matches[0]),
    ambiguous: matches.length > 1,
  };
}

export function formatCityTime(instant, zone) {
  return new Intl.DateTimeFormat('en-AU', {
    timeZone: zone, weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
    hour: 'numeric', minute: '2-digit', timeZoneName: 'short',
  }).format(instant);
}
