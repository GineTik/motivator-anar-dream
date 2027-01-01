import type { FooterBlock as FooterBlockType } from "@/payload-types";

import { ClassicFooter } from "./classic-footer";
import { SkyFooter } from "./sky-footer";

interface FooterBlockProps {
	block: FooterBlockType;
}

export function FooterBlock({ block }: FooterBlockProps) {
	if (block.variant === "classic") return <ClassicFooter block={block} />;

	return <SkyFooter block={block} />;
}
