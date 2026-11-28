/** How far the box corner nearest to the element moves from home to other */
export const cornerOffset = (rect: DOMRect, home: DOMRect, other: DOMRect) => {
	const right = rect.left + rect.width / 2 > home.left + home.width / 2;
	const bottom = rect.top + rect.height / 2 > home.top + home.height / 2;
	return {
		x: right ? other.right - home.right : other.left - home.left,
		y: bottom ? other.bottom - home.bottom : other.top - home.top,
	};
};

/** A clip-path that cuts the scroll box down to the box */
export const clipTo = (scroll: DOMRect, box: DOMRect, radius: string) => {
	const inset = [
		box.top - scroll.top,
		scroll.right - box.right,
		scroll.bottom - box.bottom,
		box.left - scroll.left,
	].map((side) => `${Math.max(0, side)}px`);
	return `inset(${inset.join(" ")} round ${radius})`;
};
