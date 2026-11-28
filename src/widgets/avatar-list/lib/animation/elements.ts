/** Every element that animates. Flip matches old and new elements by this id. */
export const ANIMATED = "[data-flip-id]";
export const SCROLL = "[data-animate-scroll]";
const HEADER = ".avatar-list-header";

/**
 * How an element animates:
 * - avatar and name: a list row, staggered by its row
 * - pin: marked with data-animate-pin, sticks to a corner of the box
 * - count: the total next to the cluster
 * - other: anything else, such as the "+N" chip
 */
type ItemKind = "avatar" | "name" | "pin" | "count" | "other";

export const kindOf = (element: Element): ItemKind => {
	if (element.hasAttribute("data-animate-pin")) return "pin";
	const id = flipId(element);
	if (id === "count") return "count";
	if (id.startsWith("avatar-")) return "avatar";
	if (id.startsWith("name-")) return "name";
	return "other";
};

/** The list row of an avatar or a name, -1 for anything else */
export const rowOf = (element: Element) => {
	return Number(flipId(element).match(/^(?:avatar|name)-(\d+)$/)?.[1] ?? -1);
};

/** The animated elements on screen, and the ones the scroll box cuts off */
export const visibleElements = (container: HTMLElement) => {
	const elements: Element[] = [];
	const cutOff = new Set<Element>();
	for (const element of container.querySelectorAll(ANIMATED)) {
		const visibility =
			kindOf(element) === "pin" ? "whole" : visibilityOf(element);
		// rows scrolled out of view stay out of the animation
		if (visibility === "hidden") continue;
		elements.push(element);
		if (visibility === "partial") cutOff.add(element);
	}
	return { elements, cutOff };
};

export interface BoxState {
	rect: DOMRect;
	radius: string;
}

export const measureBox = (box: HTMLElement): BoxState => {
	return {
		rect: box.getBoundingClientRect(),
		radius: getComputedStyle(box).borderTopLeftRadius,
	};
};

/** Lets the expanded list scroll before it runs off the bottom of the screen */
export const fitToScreen = (container: HTMLElement | null) => {
	const scroll = container?.querySelector<HTMLElement>(SCROLL);
	scroll?.style.setProperty(
		"--avatar-list-top",
		`${scroll.getBoundingClientRect().top}px`,
	);
};

const flipId = (element: Element) => {
	return element.getAttribute("data-flip-id") ?? "";
};

/** How much of the element the scroll box shows below its sticky header */
const visibilityOf = (element: Element) => {
	const scroll = element.closest(SCROLL);
	if (!scroll) return "whole";

	const rect = element.getBoundingClientRect();
	const view = scroll.getBoundingClientRect();
	const top =
		scroll.querySelector(HEADER)?.getBoundingClientRect().bottom ?? view.top;
	if (
		rect.bottom <= top ||
		rect.top >= view.bottom ||
		rect.right <= view.left ||
		rect.left >= view.right
	) {
		return "hidden";
	}
	const whole =
		rect.top >= top &&
		rect.bottom <= view.bottom &&
		rect.left >= view.left &&
		rect.right <= view.right;
	return whole ? "whole" : "partial";
};
