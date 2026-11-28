"use client";

import { gsap } from "gsap";
import Link from "next/link";
import { useEffect, useRef } from "react";

/** A circle whose edge waves in and out, drawn from the top clockwise */
const buildWavyCirclePath = (
	cx: number,
	cy: number,
	radius: number,
	waves: number,
	amplitude: number,
	steps: number,
): string => {
	const point = (step: number) => {
		const angle = (step / steps) * Math.PI * 2;
		const r = radius + amplitude * Math.sin(angle * waves);
		return [
			cx + r * Math.cos(angle - Math.PI / 2),
			cy + r * Math.sin(angle - Math.PI / 2),
		] as const;
	};
	const format = (x: number, y: number) => `${x.toFixed(3)},${y.toFixed(3)}`;

	let d = `M${format(...point(0))}`;
	// each point bends a curve that ends halfway to the next point
	for (let step = 1; step < steps; step++) {
		const [x, y] = point(step);
		const [nextX, nextY] = point(step + 1);
		d += ` Q${format(x, y)} ${format((x + nextX) / 2, (y + nextY) / 2)}`;
	}
	return `${d} Z`;
};

const wavyPath = buildWavyCirclePath(50, 50, 40, 16, 1.0, 300);

export const NotFoundContent = () => {
	const pathRef = useRef<SVGPathElement>(null);

	useEffect(() => {
		if (!pathRef.current) return;

		const tween = gsap.to(pathRef.current, {
			rotation: "+=360",
			duration: 60,
			repeat: -1,
			ease: "none",
			transformOrigin: "50% 50%",
		});

		return () => {
			tween.kill();
		};
	}, []);

	return (
		<div className="relative flex size-[min(32rem,100svw)] items-center justify-center">
			<svg
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 size-full text-gray-200"
				viewBox="0 0 100 100"
				xmlns="http://www.w3.org/2000/svg"
			>
				<path
					d={wavyPath}
					fill="none"
					ref={pathRef}
					stroke="currentColor"
					strokeWidth="0.2"
					suppressHydrationWarning
				/>
			</svg>
			<div className="flex flex-col items-center gap-4">
				<h1 className="font-bold text-7xl text-gray-900">4*4</h1>
				<p className="text-gray-500">Page not found</p>
				<Link
					className="text-gray-500 underline transition-colors hover:text-gray-900"
					href="/"
				>
					Go home
				</Link>
			</div>
		</div>
	);
};
