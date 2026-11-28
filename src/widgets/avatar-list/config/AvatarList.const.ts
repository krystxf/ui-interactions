/** Heading of the expanded list, also read out in its aria labels */
export const TITLE = "People";

/** Cubic-bezier points of the animation curve: a fast start and a slow settle */
export const EASE_CURVE = "0.32, 0.72, 0, 1";
/** How long the first row animates, in seconds */
export const DURATION = 0.25;
/** Extra seconds for each next row, so the list settles from the top */
export const STAGGER = 0.04;
/** Rows after this one land together, so long lists don't drag */
export const STAGGER_LIMIT = 12;
/** Extra seconds each next name waits before it appears */
export const NAME_DELAY = 0.04;
/** How fast leaving elements fade, so they don't cover the avatars */
export const FAST_FADE = 0.12;
/** How long the cluster's count fades in */
export const COUNT_FADE = 0.3;
