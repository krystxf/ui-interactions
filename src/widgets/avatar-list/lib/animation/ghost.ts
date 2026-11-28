import { ANIMATED } from "./elements";

const GHOST = "[data-animate-ghost]";

/**
 * A copy of a removed element at the place it was, so it can fade out there.
 * It ignores the pointer, so it never blocks the live elements.
 */
export const createGhost = (
	element: Element,
	rect: DOMRect,
	container: HTMLElement,
) => {
	const ghost = element.cloneNode(true) as HTMLElement;
	// nested animated elements leave on their own
	for (const nested of ghost.querySelectorAll(ANIMATED)) nested.remove();
	for (const image of ghost.querySelectorAll("img")) image.decoding = "sync";
	ghost.removeAttribute("data-flip-id");
	ghost.setAttribute("data-animate-ghost", "");
	ghost.setAttribute("aria-hidden", "true");

	const origin = container.getBoundingClientRect();
	Object.assign(ghost.style, {
		position: "absolute",
		left: `${rect.left - origin.left}px`,
		top: `${rect.top - origin.top}px`,
		width: `${rect.width}px`,
		height: `${rect.height}px`,
		margin: "0",
		transform: "none",
		pointerEvents: "none",
	});
	container.append(ghost);
	return ghost;
};

export const removeGhosts = (container: HTMLElement | null) => {
	for (const ghost of container?.querySelectorAll(GHOST) ?? []) {
		ghost.remove();
	}
};
