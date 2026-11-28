import { gsap } from "gsap";
import { type RefObject, useEffect, useRef } from "react";

/**
 * Plays a looping tween on `target` that speeds up while `active` and slows
 * to a stop when not. Pass `loop` as a stable object (a module const or
 * useMemo), or the tween restarts on every render.
 */
export const useRampedLoop = (
	target: RefObject<Element | null>,
	loop: gsap.TweenVars,
	active: boolean,
	{ speedUp, slowDown }: { speedUp: number; slowDown: number },
) => {
	const tween = useRef<gsap.core.Tween | null>(null);
	const ramp = useRef<gsap.core.Tween | null>(null);

	useEffect(() => {
		if (!target.current) return;
		tween.current = gsap.to(target.current, loop).timeScale(0);
		return () => {
			ramp.current?.kill();
			tween.current?.kill();
			tween.current = null;
			ramp.current = null;
		};
	}, [target, loop]);

	useEffect(() => {
		if (!tween.current) return;
		ramp.current?.kill();
		ramp.current = gsap.to(tween.current, {
			timeScale: active ? 1 : 0,
			duration: active ? speedUp : slowDown,
			ease: active ? "power2.in" : "power2.out",
		});
	}, [active, speedUp, slowDown]);
};
