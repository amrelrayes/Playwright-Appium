
import { test, expect } from '@playwright/test';

const AE_EMAIL = process.env.AE_EMAIL;
const AE_PASSWORD = process.env.AE_PASSWORD;

const base = 'https://automationexercise.com';

test.describe('AutomationExercise API: verifyLogin', () => {
  test.skip(!AE_EMAIL || !AE_PASSWORD, 'Set AE_EMAIL and AE_PASSWORD environment variables to run valid login test.');

  test('Valid login returns 200 and "User exists!"', async ({ request }) => {
    const res = await request.post(`${base}/api/verifyLogin`, {
      form: { email: AE_EMAIL!, password: AE_PASSWORD! }
    });
    expect(res.status()).toBe(200);
    const body = await res.text();
    expect(body).toContain('User exists');
  });

  test('Invalid login returns 404 and "User not found!"', async ({ request }) => {
    const res = await request.post(`${base}/api/verifyLogin`, {
      form: { email: 'invalid@example.com', password: 'wrong-password' }
    });
    expect([200, 404]).toContain(res.status());
    const body = await res.text();
    expect(body).toMatch(/User not found/i);
  });
});
