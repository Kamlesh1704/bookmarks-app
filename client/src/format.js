export function formatAddedDate(createdAt) {
    if (!createdAt || isNaN(Date.parse(createdAt.replace(' ', 'T')))) {
        return '';
    }
    // Replace space with T and enforce UTC during parsing
    const dateStr = createdAt.replace(' ', 'T') + 'Z';
    const date = new Date(dateStr);

    // Extract UTC components and format date manually
    const year = date.getUTCFullYear();
    const month = date.toLocaleString('default', { month: 'short', timeZone: 'UTC' });
    const day = date.getUTCDate();

    return `Added ${month} ${day}, ${year}`;
}