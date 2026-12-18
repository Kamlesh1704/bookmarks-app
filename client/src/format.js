export function formatAddedDate(createdAt, locale = navigator.language) {
  if (
    !createdAt ||
    typeof createdAt !== 'string' ||
    createdAt === '0000-00-00 00:00:00' ||
    !createdAt.match(/\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}:\d{2}(?:Z|([+-]\d{2}:\d{2}))?$/)
  ) {
    return '';
  }

  let date;
  if (createdAt.includes(' ')) {
    date = new Date(createdAt.replace(' ', 'T') + 'Z');
  } else if (createdAt.endsWith('Z') || createdAt.includes('+') || createdAt.includes('-')) {
    date = new Date(createdAt);
  } else {
    date = new Date(createdAt + 'Z');
  }

  if (isNaN(date.getTime()) || date.getTime() > Date.now()) {
    return '';
  }

  return `Added ${date.toLocaleDateString(locale, { year: 'numeric', month: 'short', day: 'numeric' })}`;
}
