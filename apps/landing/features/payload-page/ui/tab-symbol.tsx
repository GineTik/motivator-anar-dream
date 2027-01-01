import { Activity, Cloud, Eye, Heart, Sun, Waves } from "lucide-react";

import type { ProcessBlock } from "@/payload-types";

export type TabSymbolName = NonNullable<
	NonNullable<ProcessBlock["tabs"]>[number]["symbol"]
>;

const SYMBOLS = {
	anxiety: Waves,
	feelings: Heart,
	thoughts: Cloud,
	tension: Activity,
	zest: Sun,
	clarity: Eye,
};

export function TabSymbol({ name }: { name: TabSymbolName }) {
	const Symbol = SYMBOLS[name];

	return <Symbol aria-hidden className="size-4 text-brand-purple" />;
}
