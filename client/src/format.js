export function formatAddedDate(createdAt, locale = navigator.language) {
  if (
    !createdAt ||
    typeof createdAt !== 'string' ||
    createdAt === '0000-00-00 00:00:00' ||
    !createdAt.match(/\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}:\d{2}(?:Z|([+-]\d{2}:\d{2}))?$/)
  ) {
    return '';
  }

  const date = new Date(createdAt.includes(' ') ? createdAt.replace(' ', 'T') + 'Z' : createdAt);
  if (isNaN(date.getTime()) || date > new Date()) {
    return '';
  }

  return `Added ${date.toLocaleDateString(locale, { year: 'numeric', month: 'short', day: 'numeric' })}`;
}