export function formatAddedDate(createdAt) {
    if (!createdAt || typeof createdAt !== 'string') {
        return '';
    }

    const [datePart, timePart] = createdAt.split(' ');
    if (!datePart || !timePart) {
        return '';
    }

    const [year, month, day] = datePart.split('-').map(Number);
    const [hours, minutes, seconds] = timePart.split(':').map(Number);

    if ([year, month, day, hours, minutes, seconds].some(isNaN)) {
        return '';
    }

    const utcDate = new Date(Date.UTC(year, month - 1, day, hours, minutes, seconds));

    // Manually map month index to month name in UTC context
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const utcYear = utcDate.getUTCFullYear();
    const utcMonth = monthNames[utcDate.getUTCMonth()];
    const utcDay = utcDate.getUTCDate();

    return `Added ${utcMonth} ${utcDay}, ${utcYear}`;
}