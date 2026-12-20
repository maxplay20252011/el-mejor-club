// Prueba de extremo a extremo (necesita: npm i -D @playwright/test && npx playwright install chromium)
const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
  testDir: './e2e',
  timeout: 60000,
  use: { baseURL: 'http://localhost:4173', viewport: { width: 390, height: 844 } },
  webServer: { command: 'python3 -m http.server 4173', port: 4173, reuseExistingServer: true },
});
