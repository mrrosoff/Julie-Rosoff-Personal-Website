import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
    testDir: "tst/smoke",
    fullyParallel: true,
    use: { baseURL: "http://localhost:4183" },
    projects: [
        { name: "chrome", use: { ...devices["Desktop Chrome"] } },
        { name: "iphone", use: { ...devices["iPhone SE (3rd gen)"] } },
        { name: "iphone-sideways", use: { ...devices["iPhone 17 landscape"] } },
        { name: "ipad", use: { ...devices["iPad Pro 11"] } }
    ],
    webServer: {
        command: "npx vite build && npx wrangler pages dev dist --port 4183",
        env: { WRANGLER_SEND_METRICS: "false" },
        url: "http://localhost:4183",
        reuseExistingServer: !process.env.CI
    }
});
