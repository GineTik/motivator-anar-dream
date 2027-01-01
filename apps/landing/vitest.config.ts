import { fileURLToPath } from "url";
import path from "path";
import { defineConfig } from "vitest/config";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
	test: {
		environment: "jsdom",
		include: ["**/*.test.{ts,tsx}"],
		globals: true,
		setupFiles: ["./vitest.setup.ts"],
	},
	// Vite cannot load the string plugins Next.js expects in postcss.config.js.
	css: { postcss: {} },
	resolve: {
		alias: {
			"@": path.resolve(__dirname, "."),
		},
	},
});
