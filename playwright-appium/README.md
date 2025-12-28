
# Playwright + API + Mobile Starter (AutomationExercise)

This repository contains:

- **Part 1 — Web Automation (Playwright TypeScript)**: UI login on https://www.automationexercise.com
- **Part 2 — API Automation (Playwright API Testing)**: Login API tests
- **Part 3 — Mobile Automation (Appium + Mocha)**: Basic Android app launch & navigation

---

## Prerequisites
- Node.js 18+
- **Playwright**: `npx playwright install --with-deps`
- **Appium** (for mobile): `npm i -g appium` and Android SDK / emulator

> Set environment variables for a valid AutomationExercise account:
> - `AE_EMAIL` — your email
> - `AE_PASSWORD` — your password

---

## Install
```bash
npm install
```

## Part 1 — Web (Playwright)
Run the UI login test:
```bash
# GUI
npx playwright test tests/login.spec.ts --ui

# headless
npm run test:web
```
- Fails will capture **screenshots** automatically (configured as `only-on-failure`).
- Uses Playwright **default fixtures**.

## Part 2 — API (Playwright request)
Run the API login tests:
```bash
npm run test:api
```
- Valid login asserts **status code** and **response message**.
- Includes an optional negative test.

## Part 3 — Mobile (Appium + Mocha)
1. Start Appium:
```bash
appium
```
2. Download a sample APK (e.g., **ApiDemos**), and place it at `mobile/apps/ApiDemos-debug.apk`.
   - You can build/download from the official repo or npm package.
3. Run the mobile test:
```bash
npm run test:mobile
```

### Notes
- The mobile test uses **UiAutomator2** and runs on `Android Emulator` by default.
- Update capabilities in `mobile/tests/app.spec.ts` for your device.

---

## Project Structure
```
playwright-appium-starter/
├─ playwright.config.ts
├─ README.md
├─ pages/
│  └─ LoginPage.ts
├─ tests/
│  └─ login.spec.ts
├─ api/
│  └─ login-api.spec.ts
└─ mobile/
   ├─ pages/
   │  └─ AppPage.ts
   └─ tests/
      └─ app.spec.ts
```

---

## Troubleshooting
- If **Signup / Login** click is blocked by a consent overlay, the test attempts to dismiss it.
- Ensure `AE_EMAIL` / `AE_PASSWORD` are set; otherwise tests are skipped.

---

## License
MIT
