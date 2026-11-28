import { COUNT_FADE, DURATION, FAST_FADE } from "../../config/AvatarList.const";
import {
	type BoxState,
	kindOf,
	measureBox,
	SCROLL,
	visibleElements,
} from "./elements";
import { clipTo, cornerOffset } from "./geometry";
import { createGhost, removeGhosts } from "./ghost";
import { ease, Flip, gsap } from "./gsap";
import { boxDuration, itemDuration, rowDelay } from "./timing";

/** The box styles the animation sets, cleared again once it ends */
const BOX_PROPS = "left,top,width,height";

/** Where everything was on screen before the change, mid-animation included */
interface FirstLayout {
	flip: Flip.FlipState;
	/** Elements the scroll box cuts off. A copy of them would show in full. */
	cutOff: Set<Element>;
	box: BoxState;
}

/** Everything one open or close animation needs */
interface Transition {
	container: HTMLElement;
	first: FirstLayout;
	/** The box after the change */
	last: BoxState;
	expanding: boolean;
	/** How long the box grows or shrinks, in seconds */
	boxDuration: number;
}

export const captureLayout = (
	container: HTMLElement,
	box: HTMLElement,
): FirstLayout => {
	const { elements, cutOff } = visibleElements(container);
	return {
		flip: Flip.getState(elements, { props: "opacity" }),
		cutOff,
		box: measureBox(box),
	};
};

/**
 * Animates from the first layout to the one on screen now. Elements in both
 * layouts move with Flip, new ones enter, removed ones leave as copies, and
 * the box grows or shrinks behind them.
 */
export const animateTransition = ({
	container,
	box,
	first,
	expanding,
	avatarCount,
}: {
	container: HTMLElement;
	box: HTMLElement;
	first: FirstLayout;
	expanding: boolean;
	avatarCount: number;
}) => {
	const transition: Transition = {
		container,
		first,
		last: measureBox(box),
		expanding,
		boxDuration: boxDuration(avatarCount),
	};

	return gsap
		.timeline()
		.add(animateBox(transition, box), 0)
		.add(
			Flip.from(first.flip, {
				targets: visibleElements(container).elements,
				scale: true,
				ease,
				duration: (_index: number, element: Element) => itemDuration(element),
				onEnter: (elements) => animateEach(elements, transition, enter),
				onLeave: (elements) => animateEach(elements, transition, leave),
			}),
			0,
		);
};

/** Stops a running animation and removes what it left behind */
export const stopTransition = (
	timeline: gsap.core.Timeline | null,
	container: HTMLElement | null,
	box: HTMLElement | null,
) => {
	timeline?.kill();
	removeGhosts(container);
	if (box) gsap.set(box, { clearProps: BOX_PROPS });
};

const animateBox = (
	{ container, first, last, boxDuration }: Transition,
	box: HTMLElement,
) => {
	const timeline = gsap.timeline({ defaults: { ease, duration: boxDuration } });

	// The box sits at inset 0, so it grows or shrinks from where it was
	timeline.fromTo(
		box,
		{
			left: first.box.rect.left - last.rect.left,
			top: first.box.rect.top - last.rect.top,
			width: first.box.rect.width,
			height: first.box.rect.height,
			borderRadius: first.box.radius,
		},
		{
			left: 0,
			top: 0,
			width: last.rect.width,
			height: last.rect.height,
			borderRadius: last.radius,
			clearProps: BOX_PROPS,
		},
		0,
	);

	// The scroll box can't clip its rows to the growing box, so clip it too
	const scroll = container.querySelector(SCROLL);
	if (scroll) {
		const view = scroll.getBoundingClientRect();
		timeline.fromTo(
			scroll,
			{ clipPath: clipTo(view, first.box.rect, first.box.radius) },
			{ clipPath: clipTo(view, view, last.radius), clearProps: "clipPath" },
			0,
		);
	}
	return timeline;
};

type Animate = (
	timeline: gsap.core.Timeline,
	element: Element,
	transition: Transition,
) => void;

/** One timeline for all entering or leaving elements, for Flip to play */
const animateEach = (
	elements: Element[],
	transition: Transition,
	animate: Animate,
) => {
	const timeline = gsap.timeline({ defaults: { ease } });
	for (const element of elements) animate(timeline, element, transition);
	return timeline;
};

/** An element that is only in the new layout */
const enter: Animate = (
	timeline,
	element,
	{ first, last, expanding, boxDuration },
) => {
	const fadeIn = (vars: gsap.TweenVars) =>
		timeline.fromTo(element, { opacity: 0 }, { opacity: 1, ...vars }, 0);

	switch (kindOf(element)) {
		case "avatar":
			// it was behind the "+N" chip or scrolled out of view, so it only
			// fades in, together with its name when the list opens
			fadeIn({
				delay: expanding ? rowDelay(element) : 0,
				duration: itemDuration(element),
			});
			return;
		case "name":
			timeline.fromTo(
				element,
				{ opacity: 0, x: -6, filter: "blur(2px)" },
				{
					opacity: 1,
					x: 0,
					filter: "blur(0px)",
					delay: rowDelay(element),
					duration: itemDuration(element),
					clearProps: "transform,filter",
				},
				0,
			);
			return;
		case "pin": {
			// rides its corner of the growing box while it fades in
			const rect = element.getBoundingClientRect();
			timeline.fromTo(
				element,
				cornerOffset(rect, last.rect, first.box.rect),
				{ x: 0, y: 0, duration: boxDuration, clearProps: "transform" },
				0,
			);
			fadeIn({ duration: DURATION });
			return;
		}
		case "count":
			// a short fixed delay, so it doesn't wait for every avatar to land
			fadeIn({
				delay: DURATION / 2,
				duration: COUNT_FADE,
				ease: "power1.inOut",
			});
			return;
		default:
			fadeIn({ duration: itemDuration(element) });
	}
};

/** React already removed the element, so a copy fades out where it was */
const leave: Animate = (
	timeline,
	element,
	{ container, first, last, boxDuration },
) => {
	// a copy of a half hidden row would show in full, so it just goes
	if (first.cutOff.has(element)) return;

	const { bounds, opacity } = first.flip.getElementState(element);
	const ghost = createGhost(element, bounds, container);
	const kind = kindOf(element);
	timeline.fromTo(
		ghost,
		{ opacity },
		{
			opacity: 0,
			duration: kind === "other" ? DURATION : FAST_FADE,
			onComplete: () => ghost.remove(),
		},
		0,
	);

	if (kind === "pin") {
		// rides its corner of the shrinking box
		timeline.to(
			ghost,
			{
				...cornerOffset(bounds, first.box.rect, last.rect),
				duration: boxDuration,
			},
			0,
		);
	}
};
