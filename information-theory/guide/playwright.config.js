const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests",
  testMatch: /.*\.spec\.js/,
  timeout: 30000,
  use: {
    baseURL: "http://127.0.0.1:8013",
    screenshot: "only-on-failure",
    trace: "on-first-retry",
  },
  webServer: {
    command: "python3 -m http.server 8013 --bind 127.0.0.1",
    url: "http://127.0.0.1:8013",
    reuseExistingServer: true,
    timeout: 10000,
  },
});
