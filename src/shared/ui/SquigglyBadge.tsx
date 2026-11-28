"use client";

import { useMemo, useRef } from "react";
import { useRampedLoop } from "@/shared/lib/useRampedLoop";
import { cn } from "@/shared/lib/utils";

/** Lucide's badge outline, which rotates */
const OUTLINE =
	"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z";

/** The symbol inside the outline, from Lucide's badge icons */
const SYMBOLS = {
	info: "M12 16v-4M12 8h.01",
	success: "m9 12 2 2 4-4",
	warning: "M12 8v4M12 16h.01",
	error: "m15 9-6 6M9 9l6 6",
};

export const SquigglyBadge = ({
	variant,
	animate = false,
	className,
	duration = 6,
	ease = "none",
	repeat = -1,
	rotation = "+=360",
	strokeWidth = 2,
}: {
	variant: keyof typeof SYMBOLS;
	/** Spins the outline while true */
	animate?: boolean;
	className?: string;
	duration?: number;
	ease?: string;
	repeat?: number;
	rotation?: string;
	strokeWidth?: number;
}) => {
	const outlineRef = useRef<SVGSVGElement>(null);
	const loop = useMemo(
		() => ({ rotation, duration, repeat, ease }),
		[rotation, duration, repeat, ease],
	);
	useRampedLoop(outlineRef, loop, animate, { speedUp: 0.5, slowDown: 2 });

	const stroke = {
		fill: "none",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth,
		viewBox: "0 0 24 24",
	} as const;
	return (
		<span
			className={cn(
				"relative inline-flex items-center justify-center",
				className,
			)}
		>
			<svg
				aria-hidden="true"
				className="size-full"
				ref={outlineRef}
				{...stroke}
			>
				<path d={OUTLINE} />
			</svg>
			<svg aria-hidden="true" className="absolute size-full" {...stroke}>
				<path d={SYMBOLS[variant]} />
			</svg>
		</span>
	);
};
