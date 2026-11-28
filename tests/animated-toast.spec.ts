import { expect, test } from "@playwright/test";

test("a toast shows its message and leaves on its own", async ({ page }) => {
	const errors: string[] = [];
	page.on("pageerror", (error) => errors.push(String(error)));
	await page.goto("/toast");

	await page.getByRole("button", { name: "success" }).click();
	const toast = page.locator("[data-sonner-toast]");
	await expect(toast).toContainText("Operation completed successfully");
	// it stays 3 s, then plays its exit animation and removes itself
	await expect(toast).toHaveCount(0, { timeout: 6000 });
	expect(errors).toEqual([]);
});
