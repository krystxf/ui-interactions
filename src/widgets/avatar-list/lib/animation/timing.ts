import {
	DURATION,
	NAME_DELAY,
	STAGGER,
	STAGGER_LIMIT,
} from "../../config/AvatarList.const";
import { rowOf } from "./elements";

/** How long an element animates. Each next row takes a bit longer. */
export const itemDuration = (element: Element) => {
	const row = rowOf(element);
	return row < 0 ? DURATION : staggered(row);
};

/** A name, or an avatar that was hidden, waits for its row */
export const rowDelay = (element: Element) => {
	return (Math.min(rowOf(element), STAGGER_LIMIT) + 1) * NAME_DELAY;
};

/** The box lasts as long as the slowest avatar so none escape it */
export const boxDuration = (avatarCount: number) => {
	return staggered(avatarCount - 1);
};

const staggered = (row: number) => {
	return DURATION + Math.min(row, STAGGER_LIMIT) * STAGGER;
};
