export function formatAddedDate(createdAt) {
    if (!createdAt || isNaN(Date.parse(createdAt))) {
        return '';
    }
    // Parse the date as UTC
    const date = new Date(`${createdAt}Z`);
    // Format for the browser's locale
    return `Added ${date.toLocaleDateString(undefined, {
        year: 'numeric', 
        month: 'short', 
        day: 'numeric'
    })}`;
}