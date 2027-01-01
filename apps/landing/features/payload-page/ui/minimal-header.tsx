"use client";

import { usePathname } from "next/navigation";
import {
	type CSSProperties,
	type MouseEvent,
	type MouseEventHandler,
	type ReactNode,
	useLayoutEffect,
	useRef,
} from "react";

import { LanguageSelect } from "@/features/language-select/ui/language-select";
import type { Header } from "@/payload-types";
import { useLocale } from "@/shared/lib/i18n/use-locale";
import { buttonVariants } from "@/shared/ui/button";
import { cn } from "@/shared/lib/utils";
import { SmartLink } from "@/shared/ui/smart-link";

import { resolveHref } from "../lib/resolve-href";
import { MenuDoor } from "./menu-door";
import styles from "./minimal-header.module.css";
import { SiteLogo } from "./site-logo";

interface MinimalHeaderProps {
	data: Header;
}

const TEXTS = {
	en: { menu: "Menu", close: "Close" },
	ru: { menu: "Меню", close: "Закрыть" },
};

const DOOR_URLS = ["/blog", "/timer"];

const fontClassName = "text-brand-primary font-medium";

const menuButtonClassName =
	"flex items-center gap-3 -mr-2 p-2 bg-transparent border-none cursor-pointer text-base leading-6 font-medium text-inherit rounded-lg outline-offset-2 focus-visible:outline-2 focus-visible:outline-brand-purple";

export function MinimalHeader({ data }: MinimalHeaderProps) {
	const menuRef = useRef<HTMLDialogElement>(null);
	const pathname = usePathname();
	const texts = TEXTS[useLocale()];
	const navLinks = data.navLinks ?? [];
	const openMenu = () => {
		menuRef.current?.showModal();
		// Otherwise the browser focuses the logo and Safari outlines it
		menuRef.current?.focus();
	};
	const closeMenu = async () => {
		const menu = menuRef.current;
		if (!menu) return;

		menu.dataset.closing = "";
		await Promise.allSettled(
			menu.getAnimations({ subtree: true }).map(({ finished }) => finished),
		);
		menu.close();
		delete menu.dataset.closing;
	};
	// A link to another page keeps the menu open, so the old page never shows again
	const closeIfStaying = ({ currentTarget }: MouseEvent<HTMLAnchorElement>) => {
		if (currentTarget.target === "_blank" || currentTarget.pathname === pathname)
			closeMenu();
	};

	useLayoutEffect(() => menuRef.current?.close(), [pathname]);

	return (
		<header className={cn("z-10 absolute w-full", fontClassName)}>
			<HeaderBar logo={data.logo} logoText={data.logoText}>
				<button
					type="button"
					aria-haspopup="dialog"
					className={cn(menuButtonClassName, "group")}
					onClick={openMenu}
				>
					{texts.menu}
					<span aria-hidden className="flex flex-col gap-[7px]">
						<span className="h-0.5 w-[22px] rounded-full bg-current transition-transform duration-300 group-hover:translate-y-[2px]" />
						<span className="h-0.5 w-[22px] rounded-full bg-current transition-transform duration-300 group-hover:-translate-y-[2px]" />
					</span>
				</button>
			</HeaderBar>

			<dialog
				ref={menuRef}
				tabIndex={-1}
				aria-label={texts.menu}
				onCancel={(event) => {
					event.preventDefault();
					closeMenu();
				}}
				className={cn(
					fontClassName,
					styles.menu,
					"fixed inset-0 m-0 size-full max-w-none max-h-none border-none p-0 outline-none overflow-y-auto overscroll-contain",
					"bg-[#eaf1fc] bg-[url(/sky.avif)] bg-cover bg-center backdrop:bg-transparent",
				)}
			>
				<div className="min-h-full flex flex-col">
					<HeaderBar
						logo={data.logo}
						logoText={data.logoText}
						onLogoClick={closeIfStaying}
					>
						<button
							type="button"
							className={menuButtonClassName}
							onClick={closeMenu}
						>
							{texts.close}
							<svg
								aria-hidden
								width="22"
								height="22"
								viewBox="0 0 22 22"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
							>
								<path d="M4 4l14 14M18 4L4 18" />
							</svg>
						</button>
					</HeaderBar>

					{/* Phones: the content fills the whole screen. Wider: two columns in the middle, the bottom padding is as tall as the bar above. */}
					<nav className="max-sm:flex-1 sm:my-auto mx-auto w-full max-w-[1240px] px-4 sm:px-5 pt-2 sm:pt-0 pb-5 sm:[@media(min-height:700px)]:pb-[104px] flex flex-col sm:grid sm:grid-cols-[1fr_auto] sm:grid-rows-[1fr_auto] gap-x-6 lg:gap-x-10 gap-y-6">
						<ul className="list-none m-0 p-0 lg:pt-6 flex flex-col gap-[clamp(0px,1svh,8px)] lg:gap-3.5">
							{navLinks
								.filter(({ url }) => !DOOR_URLS.includes(resolveHref(url)))
								.map(({ id, label, url }, index) => (
									<li
										key={id}
										style={{ "--order": index } as CSSProperties}
										className={styles.item}
									>
										<SmartLink
											href={resolveHref(url)}
											onClick={closeIfStaying}
											className="inline-block lowercase first-letter:uppercase text-[clamp(36px,6.4svh,54px)] sm:text-[clamp(36px,6svh,48px)] leading-[1.17] lg:text-[64px] lg:leading-[72px] tracking-[-0.03em] text-inherit no-underline transition-[color,translate] duration-300 hover:text-brand-purple lg:hover:translate-x-2"
										>
											{label}
										</SmartLink>
									</li>
								))}
						</ul>

						<ul className="list-none m-0 p-0 max-sm:flex-1 max-sm:min-h-[190px] sm:row-span-2 flex gap-3 lg:gap-5">
							{navLinks
								.filter(({ url }) => DOOR_URLS.includes(resolveHref(url)))
								.map(({ id, label, url }, index) => (
									<li
										key={id}
										style={{ "--order": index + 2 } as CSSProperties}
										className={cn(styles.item, "@container flex-1 sm:flex-none sm:w-[180px] md:w-[230px] lg:w-[300px]")}
									>
										<MenuDoor
											label={label}
											url={resolveHref(url)}
											onClick={closeIfStaying}
										/>
									</li>
								))}
						</ul>

						<div className={styles.item} style={{ "--order": 4 } as CSSProperties}>
							<SmartLink
								href={resolveHref(data.url)}
								onClick={closeIfStaying}
								className={cn(
									buttonVariants({ variant: "solid" }),
									"rounded-full max-[479px]:py-4 w-full sm:w-auto",
								)}
							>
								{data.ctaText}
							</SmartLink>
						</div>
					</nav>
				</div>
			</dialog>
		</header>
	);
}

interface HeaderBarProps {
	logo: Header["logo"];
	logoText: Header["logoText"];
	onLogoClick?: MouseEventHandler<HTMLAnchorElement>;
	children: ReactNode;
}

/** Drawn on the page and again in the open menu, at the same place. */
function HeaderBar({ logo, logoText, onLogoClick, children }: HeaderBarProps) {
	return (
		<div
			data-site-bar
			className="mx-auto w-full max-w-[1240px] py-5 md:py-8 px-4 sm:px-5 flex items-center justify-between gap-3 sm:gap-6"
		>
			<SiteLogo logo={logo} text={logoText} hasTextBesideLogo onClick={onLogoClick} />
			<div className="flex items-center min-[360px]:gap-3 sm:gap-6">
				<LanguageSelect />
				{children}
			</div>
		</div>
	);
}
