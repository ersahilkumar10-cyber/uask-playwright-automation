module.exports = {
  testDir: './tests',
  timeout: 60000,
  use: {
    browserName: 'chromium',
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium' },
    },
  ],
  reporter: [['html', { outputFolder: 'playwright-report' }]],
  // Store artifacts inside project folder to avoid C:\Users permission issues
  outputDir: 'test-results',
};
