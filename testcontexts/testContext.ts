export function makeRandomEmail(base = 'user') {
    const ts = Date.now();
    return `${base}+${ts}@example.com`;
}
