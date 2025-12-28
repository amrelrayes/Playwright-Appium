
import { remote, Browser } from 'webdriverio';
import { describe, it, before, after } from 'mocha';
import { expect } from 'chai';
import AppPage from '../pages/AppPage';

let driver: Browser;
let app: AppPage;

describe('Mobile: Launch app, tap element, assert transition', function () {
  this.timeout(120000);

  before(async () => {
    driver = await remote({
      hostname: '127.0.0.1',
      port: 4723,
      path: '/',
      logLevel: 'error',
      capabilities: {
        platformName: 'Android',
        'appium:automationName': 'UiAutomator2',
        'appium:deviceName': process.env.ANDROID_DEVICE_NAME || 'Android Emulator',
        // Place the sample APK at mobile/apps/ApiDemos-debug.apk
        'appium:app': process.env.ANDROID_APP_PATH || `${__dirname}/../apps/ApiDemos-debug.apk`,
        'appium:autoGrantPermissions': true
      }
    });
    app = new AppPage(driver);
  });

  it('should tap Accessibility and assert the new screen title', async () => {
    await app.tapByText('Accessibility');
    await app.assertTitleVisible('Accessibility');
  });

  after(async () => {
    if (driver) { await driver.deleteSession(); }
  });
});
