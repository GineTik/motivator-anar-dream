import type { ReactNode } from "react";

const NETWORKS: { name: string; domain: string; drawing: ReactNode }[] = [
	{
		name: "Instagram",
		domain: "instagram.com",
		drawing: (
			<>
				<rect x="3" y="3" width="18" height="18" rx="5.5" />
				<circle cx="12" cy="12" r="4.1" />
				<path d="M17 7h.01" strokeWidth="2.4" />
			</>
		),
	},
	{
		name: "Facebook",
		domain: "facebook.com",
		drawing: (
			<path d="M17.5 2.5H15a4.5 4.5 0 0 0-4.5 4.5v3h-3v4h3v7.5h4V14h2.8l.9-4h-3.7V7.5a1 1 0 0 1 1-1h2z" />
		),
	},
	{
		name: "TikTok",
		domain: "tiktok.com",
		drawing: <path d="M10 11.2a5 5 0 1 0 4.5 5V3a5.5 5.5 0 0 0 5 5.3" />,
	},
	{
		name: "Telegram",
		domain: "t.me",
		drawing: <path d="M15 10l-4 4 6 6 4-16-18 7 4 2 2 6 3-4" />,
	},
];

export const findNetwork = (href: string) =>
	NETWORKS.find(({ domain }) => href.includes(domain));

export function SocialIcon({ children }: { children: ReactNode }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.7"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden
			className="size-[22px]"
		>
			{children}
		</svg>
	);
}
