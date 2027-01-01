import type { Locale } from "./i18n/locales";

const PARTNER = /^https:\/\/(www\.)?omnethea\.com(?=[/?#]|$)/;

/** The same page of OmneThea has different addresses in Russian and English. */
const PAGES: Record<Locale, string>[] = [
	{ en: "/en/app", ru: "/prilozhenie" },
	{ en: "/en/practices", ru: "/praktiki" },
	{ en: "/en/istina", ru: "/istina" },
];

export const isPartnerHref = (href: string) => PARTNER.test(href);

/** Leads to OmneThea in the visitor's language; an unknown address stays as it is. */
export function localizePartnerHref(href: string, locale: Locale): string {
	if (!isPartnerHref(href)) return href;

	const url = new URL(href);
	const page = PAGES.find((addresses) =>
		Object.values(addresses).includes(url.pathname),
	);
	if (!page) return href;

	url.pathname = page[locale];
	return url.href;
}
