"use client";

import { type SVGProps, useRef } from "react";
import { useRampedLoop } from "@/shared/lib/useRampedLoop";

/** Slides the wave by one tile, so it looks like it flows */
const LOOP = { attr: { x: "+=15" }, duration: 2, repeat: -1, ease: "none" };

export const SquigglyLine = ({
	animate = false,
	...props
}: SVGProps<SVGSVGElement> & { animate?: boolean }) => {
	const patternRef = useRef<SVGPatternElement>(null);
	useRampedLoop(patternRef, LOOP, animate, { speedUp: 1, slowDown: 5 });

	return (
		<svg
			aria-hidden="true"
			height="4"
			xmlns="http://www.w3.org/2000/svg"
			{...props}
		>
			<defs>
				<pattern
					height="4"
					id="squigglyPattern"
					patternUnits="userSpaceOnUse"
					ref={patternRef}
					width="15"
					x="0"
					y="0"
				>
					<path
						d="M0 1C3.80745 1 3.80745 3 7.6149 3C11.4223 3 11.4223 1 15.2298 1"
						fill="none"
						stroke="currentColor"
						strokeWidth="1"
					/>
				</pattern>
				<linearGradient id="squigglyFade">
					<stop offset="0%" stopColor="white" stopOpacity="0" />
					<stop offset="15%" stopColor="white" stopOpacity="1" />
					<stop offset="85%" stopColor="white" stopOpacity="1" />
					<stop offset="100%" stopColor="white" stopOpacity="0" />
				</linearGradient>
				<mask id="squigglyMask">
					<rect fill="url(#squigglyFade)" height="4" width="100%" x="0" y="0" />
				</mask>
			</defs>
			<rect
				fill="url(#squigglyPattern)"
				height="4"
				mask="url(#squigglyMask)"
				width="100%"
				x="0"
				y="0"
			/>
		</svg>
	);
};
