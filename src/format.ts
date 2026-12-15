/** Numbers in the viewer's language, by formatters that are kept, as making one takes far longer than using it. */
const formatters = new Map<string, Intl.NumberFormat>();

export function numberText(language: string, value: number, digits: number): string {
    const key = `${language} ${digits}`;
    let formatter = formatters.get(key);
    if (!formatter) {
        formatter = new Intl.NumberFormat(language, { minimumFractionDigits: digits, maximumFractionDigits: digits });
        formatters.set(key, formatter);
    }
    // A value that rounds to zero from below would keep its minus.
    return formatter.format(Number(value.toFixed(digits)) || 0);
}
