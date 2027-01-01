"use client";

import Link from "next/link";
import { type ComponentProps, forwardRef } from "react";

import { localizeHref } from "@/shared/lib/i18n/locales";
import { useLocale } from "@/shared/lib/i18n/use-locale";
import { isPartnerHref, localizePartnerHref } from "@/shared/lib/partner-href";
import { isExternalHref } from "@/shared/lib/utils";

type SmartLinkProps = ComponentProps<"a"> & {
	href: string;
	openInNewTab?: boolean;
};

/** Inside the site it keeps the visitor in their language. */
export const SmartLink = forwardRef<HTMLAnchorElement, SmartLinkProps>(
	({ href, openInNewTab, children, ...rest }, ref) => {
		const locale = useLocale();
		const isExternal = isExternalHref(href);
		const targetProps =
			isExternal || openInNewTab
				? { target: "_blank" as const, rel: "noopener noreferrer" }
				: {};

		if (isExternal) {
			return (
				<a
					ref={ref}
					href={localizePartnerHref(href, locale)}
					{...targetProps}
					// Google asks to mark the links of an affiliate site to its partner.
					rel={isPartnerHref(href) ? "sponsored noopener" : targetProps.rel}
					{...rest}
				>
					{children}
				</a>
			);
		}

		// Loads the whole page in advance, so it opens at once
		return (
			<Link ref={ref} href={localizeHref(href, locale)} prefetch {...targetProps} {...rest}>
				{children}
			</Link>
		);
	},
);

SmartLink.displayName = "SmartLink";
