import { expect, type Page, test } from "@playwright/test";

/** Longer than the slowest open or close animation, in ms */
const SETTLE = 1500;

const LISTS = [
	{ name: "plain stack", index: 0 },
	{ name: "cluster", index: 1 },
	{ name: "crowd", index: 2 },
];

const NOTHING_LEFT = {
	ghosts: 0,
	styled: [],
	boxesWithInlineSize: 0,
	pageScrolls: false,
};

/** Collects uncaught errors, so a test can fail on them */
const watchErrors = (page: Page) => {
	const errors: string[] = [];
	page.on("pageerror", (error) => errors.push(String(error)));
	return errors;
};

/** Whatever an open or close animation left behind after it ended */
const leftovers = (page: Page) =>
	page.evaluate(() => {
		const styled = [...document.querySelectorAll("[data-flip-id]")]
			.filter((element) => {
				const style = getComputedStyle(element);
				return (
					style.transform !== "none" ||
					style.opacity !== "1" ||
					style.filter !== "none"
				);
			})
			.map((element) => element.getAttribute("data-flip-id"));
		const boxes = [
			...document.querySelectorAll<HTMLElement>(
				".avatar-list > div:first-child",
			),
		].filter((box) =>
			["left", "top", "width", "height", "transform"].some(
				(property) => box.style.getPropertyValue(property) !== "",
			),
		);
		return {
			ghosts: document.querySelectorAll("[data-animate-ghost]").length,
			styled,
			boxesWithInlineSize: boxes.length,
			pageScrolls:
				(document.scrollingElement?.scrollHeight ?? 0) > window.innerHeight,
		};
	});

/** Clicks a button and counts, frame by frame, the avatars without a photo */
const framesWithoutPhotos = (page: Page, button: string, index: number) =>
	page.evaluate(
		async ([label, nth]) => {
			const missing = () =>
				[...document.querySelectorAll('[data-flip-id^="avatar-"]')].filter(
					(avatar) => !avatar.querySelector("img"),
				).length;
			const target = document.querySelectorAll<HTMLElement>(
				`[aria-label="${label}"]`,
			)[nth];
			target?.click();
			const counts = [missing()];
			for (let frame = 0; frame < 5; frame++) {
				await new Promise(requestAnimationFrame);
				counts.push(missing());
			}
			return counts;
		},
		[button, index] as const,
	);

test.beforeEach(async ({ page }) => {
	await page.goto("/avatar-list");
});

for (const { name, index } of LISTS) {
	test(`the ${name} opens and closes without leftovers`, async ({ page }) => {
		const errors = watchErrors(page);

		await page.getByRole("button", { name: "Show People" }).nth(index).click();
		await expect(page.getByRole("region", { name: "People" })).toBeVisible();
		await page.waitForTimeout(SETTLE);
		expect(await leftovers(page)).toEqual(NOTHING_LEFT);

		await page.getByRole("button", { name: "Close People" }).click();
		await expect(page.getByRole("region", { name: "People" })).toHaveCount(0);
		await page.waitForTimeout(SETTLE);
		expect(await leftovers(page)).toEqual(NOTHING_LEFT);
		expect(errors).toEqual([]);
	});
}

test("a list closed mid-animation ends closed and clean", async ({ page }) => {
	const errors = watchErrors(page);

	await page.getByRole("button", { name: "Show People" }).nth(2).click();
	await page.waitForTimeout(150);
	await page.getByRole("button", { name: "Close People" }).click();
	await page.waitForTimeout(SETTLE);

	await expect(page.getByRole("region", { name: "People" })).toHaveCount(0);
	expect(await leftovers(page)).toEqual(NOTHING_LEFT);
	expect(errors).toEqual([]);
});

test("every avatar shows its photo from the first frame", async ({ page }) => {
	for (const { index } of LISTS) {
		const opening = await framesWithoutPhotos(page, "Show People", index);
		await page.waitForTimeout(SETTLE);
		const closing = await framesWithoutPhotos(page, "Close People", 0);
		await page.waitForTimeout(SETTLE);
		expect([...opening, ...closing].every((count) => count === 0)).toBe(true);
	}
});
