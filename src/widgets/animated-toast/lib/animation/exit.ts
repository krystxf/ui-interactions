import { gsap } from "gsap";
import { POP_SCALE } from "../../config/AnimatedToast.const";
import type { ToastElements } from "../../model/AnimatedToast.types";

/** Hides the text, shrinks the toast back to its icon, then pops it out */
export const playExit = (
	{ container, icon, text }: ToastElements,
	offsetY: number,
	onComplete: () => void,
) => {
	return (
		gsap
			.timeline({ defaults: { duration: 0.3, ease: "power2.in" }, onComplete })
			.to(text, { opacity: 0, duration: 0.2 })
			// shrink back to the icon
			.to(text, { width: 0, marginLeft: 0, duration: 0.35 })
			.to(container, { paddingRight: "0.25rem" }, "<")
			.to(icon, { backgroundColor: "transparent", duration: 0.35 }, "<")
			// pop out towards the edge of the screen
			.to(container, { scale: POP_SCALE, opacity: 0, y: offsetY })
	);
};
