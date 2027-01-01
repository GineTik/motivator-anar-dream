"use client";

import { createContext, type ReactNode, useContext } from "react";

import { DEFAULT_LOCALE, type Locale } from "./locales";

const LocaleContext = createContext<Locale>(DEFAULT_LOCALE);

interface LocaleProviderProps {
	locale: Locale;
	children: ReactNode;
}

/**
 * Carries the language the server rendered the page in. `useParams` cannot: when a link to "/" is
 * preloaded, Vercel skips the rewrite to "/en" and answers with the language "index".
 */
export function LocaleProvider({ locale, children }: LocaleProviderProps) {
	return <LocaleContext value={locale}>{children}</LocaleContext>;
}

export const useLocale = (): Locale => useContext(LocaleContext);
