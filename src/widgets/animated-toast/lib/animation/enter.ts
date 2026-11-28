import { gsap } from "gsap";
import { POP_SCALE } from "../../config/AnimatedToast.const";
import type {
	ToastElements,
	ToastVariant,
} from "../../model/AnimatedToast.types";

/** Pops the icon in, then widens the toast to show the text */
export const playEnter = (
	{ container, icon, text }: ToastElements,
	theme: ToastVariant,
	offsetY: number,
) => {
	gsap.set(container, { scale: POP_SCALE, opacity: 0, y: offsetY });
	gsap.set(icon, { backgroundColor: "transparent" });
	gsap.set(text, { width: 0, opacity: 0, marginLeft: 0 });

	return (
		gsap
			.timeline({ defaults: { duration: 0.3, ease: "power2.out" } })
			// pop in with a small overshoot, then settle
			.to(container, {
				opacity: 1,
				scale: 1.1,
				y: 0,
				backgroundColor: theme.bgColor,
			})
			.to(container, { scale: 1, duration: 0.25, ease: "power2.inOut" })
			// widen to make room for the text
			.to(container, { paddingRight: "1.5rem" })
			.to(icon, { backgroundColor: theme.iconBgColor }, "<")
			.to(text, { width: "auto", marginLeft: "0.5rem", duration: 0.4 }, "<")
			// show the text just before the toast is fully wide
			.to(text, { opacity: 1, duration: 0.25 }, "-=0.15")
	);
};
