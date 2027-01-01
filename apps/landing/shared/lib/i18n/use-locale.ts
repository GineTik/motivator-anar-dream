"use client";

import { useParams } from "next/navigation";

import { DEFAULT_LOCALE, type Locale } from "./locales";

export const useLocale = (): Locale =>
	useParams<{ locale?: Locale }>().locale ?? DEFAULT_LOCALE;
