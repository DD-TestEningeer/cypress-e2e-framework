const { defineConfig } = require('cypress');

const envMap = {
  dev: 'https://opensource-demo.orangehrmlive.com',
  qa: 'https://opensource-demo.orangehrmlive.com',
  staging: 'https://staging.example.com',
  prod: 'https://www.example.com'
};

const currentEnv = process.env.CYPRESS_ENV || 'dev';
const baseUrl = envMap[currentEnv] || envMap.dev;

module.exports = defineConfig({
  e2e: {
    baseUrl,
    specPattern: 'cypress/e2e/tests/**/*.spec.js',
    supportFile: 'cypress/support/e2e.js',
    setupNodeEvents(on, config) {
      // Node event listeners (artifact collection, custom logging) can go here.
      return config;
    },
    // Optional: retry failed tests once during CI runs
    retries: {
      runMode: 1,
      openMode: 0
    }
  },
  reporter: 'mochawesome',
  reporterOptions: {
    reportDir: 'cypress/reports',
    overwrite: false,
    html: false,
    json: true
  },
  video: false,
  screenshotsFolder: 'cypress/screenshots',
  downloadsFolder: 'cypress/downloads'
});
