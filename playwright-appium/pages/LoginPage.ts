
import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly signupLoginLink: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly loggedInAs: Locator;

  constructor(page: Page) {
    this.page = page;
    this.signupLoginLink = page.getByRole('link', { name: /Signup\s*\/\s*Login/i });
    this.emailInput = page.locator('input[name="email"], input[data-qa="login-email"]');
    this.passwordInput = page.locator('input[name="password"], input[data-qa="login-password"]');
    this.loginButton = page.locator('button[type="submit"], button[data-qa="login-button"]');
    this.loggedInAs = page.locator('li:has-text("Logged in as")');
  }

  async gotoHome() {
    await this.page.goto('/');
  }

  async dismissConsentIfPresent() {
    const overlay = this.page.locator('div.fc-consent-root, div.fc-dialog-overlay');
    if (await overlay.count()) {
      const allow = this.page.locator('button:has-text("Allow all"), button:has-text("Allow All"), button:has-text("Accept All")');
      if (await allow.first().isVisible()) {
        await allow.first().click({ trial: false });
      } else {
        // Try pressing Escape as fallback
        await this.page.keyboard.press('Escape');
      }
    }
  }

  async openSignupLogin() {
    await this.signupLoginLink.click();
    await expect(this.page.getByRole('heading', { name: /Login to your account/i })).toBeVisible();
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async assertLoggedIn(username: string) {
    await expect(this.loggedInAs).toContainText(username, { timeout: 10000 });
  }
}

export default LoginPage;
