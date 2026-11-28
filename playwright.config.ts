import { defineConfig } from "@playwright/test";

const PORT = 3100;

export default defineConfig({
	testDir: "tests",
	use: {
		baseURL: `http://localhost:${PORT}`,
		// the Chrome installed on the machine, so no browser download is needed
		channel: "chrome",
		viewport: { width: 1280, height: 800 },
	},
	webServer: {
		command: `pnpm dev --port ${PORT}`,
		url: `http://localhost:${PORT}`,
		reuseExistingServer: !process.env.CI,
	},
});
