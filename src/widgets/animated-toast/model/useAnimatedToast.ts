import { gsap } from "gsap";
import { useCallback, useEffect, useRef } from "react";
import { toast } from "sonner";
import { useWebHaptics } from "web-haptics/react";
import { SLIDE_DISTANCE, VISIBLE_FOR } from "../config/AnimatedToast.const";
import { playEnter } from "../lib/animation/enter";
import { playExit } from "../lib/animation/exit";
import type {
	ToastElements,
	ToastPosition,
	ToastVariant,
} from "./AnimatedToast.types";

/**
 * Plays the toast in when it mounts. After VISIBLE_FOR seconds it plays the
 * toast out, then removes it from Sonner.
 */
export const useAnimatedToast = ({
	toastId,
	theme,
	position,
}: {
	toastId: string | number;
	theme: ToastVariant;
	position?: ToastPosition;
}) => {
	const containerRef = useRef<HTMLDivElement>(null);
	const iconRef = useRef<HTMLDivElement>(null);
	const textRef = useRef<HTMLSpanElement>(null);
	const dismissingRef = useRef(false);
	const { trigger: haptic } = useWebHaptics();
	// the toast slides in from the edge of the screen it sits on
	const offsetY = position?.startsWith("bottom")
		? SLIDE_DISTANCE
		: -SLIDE_DISTANCE;

	const dismiss = useCallback(() => {
		const elements = toastElements(
			containerRef.current,
			iconRef.current,
			textRef.current,
		);
		if (!elements || dismissingRef.current) return;
		dismissingRef.current = true;
		playExit(elements, offsetY, () => {
			toast.dismiss(toastId);
		});
	}, [toastId, offsetY]);

	useEffect(() => {
		const elements = toastElements(
			containerRef.current,
			iconRef.current,
			textRef.current,
		);
		if (!elements) return;

		haptic(theme.haptic);
		const enter = playEnter(elements, theme, offsetY);
		const exitLater = gsap.delayedCall(VISIBLE_FOR, dismiss);
		return () => {
			enter.kill();
			exitLater.kill();
		};
	}, [theme, haptic, dismiss, offsetY]);

	return { containerRef, iconRef, textRef };
};

const toastElements = (
	container: HTMLElement | null,
	icon: HTMLElement | null,
	text: HTMLElement | null,
): ToastElements | null => {
	return container && icon && text ? { container, icon, text } : null;
};
