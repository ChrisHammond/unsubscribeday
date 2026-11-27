export function blackFriday(year) {
  const first = new Date(year, 10, 1);
  return new Date(year, 10, 23 + (4 - first.getDay() + 7) % 7);
}

export function nextObservance(now = new Date()) {
  const year = now.getFullYear();
  const date = blackFriday(year);
  const end = new Date(year, 10, date.getDate() + 1);
  if (now >= end) return { date: blackFriday(year + 1), today: false };
  return { date, today: now >= date };
}

export function dateLabel(date) {
  return new Intl.DateTimeFormat('en-US', { dateStyle: 'long' }).format(date);
}
