export const now = new Date();
export const datetime = new Intl.DateTimeFormat();
export const locale = datetime.resolvedOptions().locale;
const defopts = {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
};


export function setDate(pageDateId,format=defopts) {
    const pdateo = document.querySelector(`#${pageDateId}`);
    const opts = format || defopts;

    pdateo.innerHTML = `<p>${now.toLocaleTimeString(locale, opts)}</p><p>Page Last Modified: ${document.lastModified}</p>`;
    // document.lastModified
};

export function getDateDiff(dateEarlier,dateLater) {
    const change = dateLater - dateEarlier;
    const seconds = change / 1000;
    const minutes = seconds / 60;
    const hours = minutes / 60;
    const days = hours / 24;
    const weeks = days / 7;
    const years = days / 365.25;

    const res = {
        milliseconds: Math.floor( change),
        seconds: Math.floor(seconds),
        minutes: Math.floor(minutes),
        hours: Math.floor(hours),
        days: Math.floor(days),
        weeks: Math.floor(weeks),
        years: Math.floor(years),
        date1: dateEarlier,
        date2: dateLater
    };

    return res;
}