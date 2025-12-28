
import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage';

const AE_EMAIL = process.env.AE_EMAIL;
const AE_PASSWORD = process.env.AE_PASSWORD;
const AE_USERNAME = process.env.AE_USERNAME || (AE_EMAIL ? AE_EMAIL.split('@')[0] : '');

test.describe('AutomationExercise: User Login Flow', () => {
  test.skip(!AE_EMAIL || !AE_PASSWORD, 'Set AE_EMAIL and AE_PASSWORD environment variables to run this test.');

  test('Login and assert username appears', async ({ page }) => {
    const login = new LoginPage(page);

    await login.gotoHome();
    await login.dismissConsentIfPresent();
    await login.openSignupLogin();

    await login.login(AE_EMAIL!, AE_PASSWORD!);

    // Assert successful login by confirming "Logged in as <username>" appears
    await login.assertLoggedIn(AE_USERNAME);

    // Additional assertion: Logout link should be visible after login
    await expect(page.getByRole('link', { name: /Logout/i })).toBeVisible();
  });
});
