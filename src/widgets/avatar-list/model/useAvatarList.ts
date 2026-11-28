import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { fitToScreen } from "../lib/animation/elements";
import { removeGhosts } from "../lib/animation/ghost";
import { gsap } from "../lib/animation/gsap";
import { animateTransition, captureLayout } from "../lib/animation/transition";

/**
 * Opens and closes an avatar list. React swaps the layout at once, then GSAP
 * Flip animates each element from where it was on screen.
 */
export const useAvatarList = (avatarCount: number) => {
	const [expanded, setExpanded] = useState(false);
	const slotRef = useRef<HTMLDivElement>(null);
	const containerRef = useRef<HTMLDivElement>(null);
	const boxRef = useRef<HTMLDivElement>(null);
	const triggerRef = useRef<HTMLButtonElement>(null);
	const closeRef = useRef<HTMLButtonElement>(null);
	const animation = useRef<gsap.Context | null>(null);

	// stop animating once the list is gone
	useEffect(
		() => () => {
			animation.current?.revert();
		},
		[],
	);

	// kills every tween and puts back the styles it changed
	const stop = () => {
		animation.current?.revert();
		animation.current = null;
	};

	const toggle = () => {
		const expanding = !expanded;
		const container = containerRef.current;
		const box = boxRef.current;

		const update = () => {
			// the slot keeps the collapsed height, so the open list doesn't grow the page
			const slot = slotRef.current;
			if (slot) slot.style.height = expanding ? `${slot.offsetHeight}px` : "";
			flushSync(() => setExpanded(expanding));
			fitToScreen(container);
			// the clicked button is gone, so move focus to its counterpart
			(expanding ? closeRef : triggerRef).current?.focus();
		};

		if (
			!container ||
			!box ||
			window.matchMedia("(prefers-reduced-motion: reduce)").matches
		) {
			stop();
			update();
			return;
		}

		const first = captureLayout(container, box);
		stop();
		update();
		animation.current = gsap.context(() => {
			animateTransition({ container, box, first, expanding, avatarCount });
			// the copies of removed elements are not tweens, so remove them here
			return () => removeGhosts(container);
		});
	};

	const onKeyDown = (event: KeyboardEvent) => {
		if (expanded && event.key === "Escape") toggle();
	};

	return {
		boxRef,
		closeRef,
		containerRef,
		expanded,
		onKeyDown,
		slotRef,
		toggle,
		triggerRef,
	};
};
