import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
    testDir: "tst/smoke",
    fullyParallel: true,
    use: { baseURL: "http://localhost:4183" },
    projects: [
        { name: "chrome", use: { ...devices["Desktop Chrome"] } },
        { name: "safari", use: { ...devices["Desktop Safari"] } },
        { name: "iphone", use: { ...devices["iPhone 17"] } },
        { name: "iphone-sideways", use: { ...devices["iPhone 17 landscape"] } },
        { name: "iphone-se", use: { ...devices["iPhone SE (3rd gen)"] } },
        { name: "ipad", use: { ...devices["iPad Pro 11"] } },
        { name: "ipad-sideways", use: { ...devices["iPad Pro 11 landscape"] } },
        { name: "pixel", use: { ...devices["Pixel 10"] } },
        { name: "galaxy", use: { ...devices["Galaxy S24"] } },
        {
            name: "smallest-phone",
            use: { ...devices["Galaxy S24"], viewport: { width: 320, height: 568 } }
        }
    ],
    webServer: {
        command: "npx vite build && npx wrangler pages dev dist --port 4183",
        env: { WRANGLER_SEND_METRICS: "false" },
        url: "http://localhost:4183",
        reuseExistingServer: !process.env.CI
    }
});
