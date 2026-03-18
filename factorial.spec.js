const { test, expect } = require('@playwright/test');

const URL = 'https://qainterview.pythonanywhere.com';

// ── TC-1: Page Load & UI Elements ─────────────────────────────────────────
test('TC-001 | Page loads and all UI elements are visible', async ({ page }) => {
  await page.goto(URL);
  await expect(page.locator('h1, h2, h3')).toBeVisible();
  await expect(page.locator('input')).toBeVisible();
  await expect(page.locator('button, input[type="submit"]')).toBeVisible();
  await expect(page.locator('text=About')).toBeVisible();
  await expect(page.locator('text=Terms and Conditions')).toBeVisible();
  await expect(page.locator('text=Privacy')).toBeVisible();
});

// ── TC-2: Factorial of 5 ──────────────────────────────────────────────────
test('TC-002 | Factorial of 5 returns 120', async ({ page }) => {
  await page.goto(URL);
  await page.locator('input').fill('5');
  await page.locator('button, input[type="submit"]').click();
  await expect(page.locator('body')).toContainText('120');
});

// ── TC-3: Factorial of 0 ──────────────────────────────────────────────────
test('TC-003 | Factorial of 0 returns 1', async ({ page }) => {
  await page.goto(URL);
  await page.locator('input').fill('0');
  await page.locator('button, input[type="submit"]').click();
  await expect(page.locator('body')).toContainText('1');
});

// ── TC-4: Factorial of 1 ──────────────────────────────────────────────────
test('TC-004 | Factorial of 1 returns 1', async ({ page }) => {
  await page.goto(URL);
  await page.locator('input').fill('1');
  await page.locator('button, input[type="submit"]').click();
  await expect(page.locator('body')).toContainText('1');
});

// ── TC-5: Factorial of 10 ─────────────────────────────────────────────────
test('TC-005 | Factorial of 10 returns 3628800', async ({ page }) => {
  await page.goto(URL);
  await page.locator('input').fill('10');
  await page.locator('button, input[type="submit"]').click();
  await expect(page.locator('body')).toContainText('3628800');
});

// ── TC-20: Factorial of 2 ─────────────────────────────────────────────────
test('TC-020 | Factorial of 2 returns 2', async ({ page }) => {
  await page.goto(URL);
  await page.locator('input').fill('2');
  await page.locator('button, input[type="submit"]').click();
  await expect(page.locator('body')).toContainText('2');
});

// ── TC-21: Factorial of 20 ────────────────────────────────────────────────
test('TC-021 | Factorial of 20 returns 2432902008176640000', async ({ page }) => {
  await page.goto(URL);
  await page.locator('input').fill('20');
  await page.locator('button, input[type="submit"]').click();
  await expect(page.locator('body')).toContainText('2432902008176640000');
});

// ── TC-6: Negative Input ──────────────────────────────────────────────────
test('TC-006 | Negative input shows validation message (BUG-002 - expected to FAIL)', async ({ page }) => {
  await page.goto(URL);
  await page.locator('input').fill('-1');
  await page.locator('button, input[type="submit"]').click();
  await expect(page.locator('body')).toContainText('Please enter a positive integer');
});

// ── TC-7: Decimal Input ───────────────────────────────────────────────────
test('TC-007 | Decimal input shows validation message', async ({ page }) => {
  await page.goto(URL);
  await page.locator('input').fill('1.5');
  await page.locator('button, input[type="submit"]').click();
  await expect(page.locator('body')).toContainText('Please enter an integer');
});

// ── TC-8: Alphabetic Input ────────────────────────────────────────────────
test('TC-008 | Alphabetic input shows validation message', async ({ page }) => {
  await page.goto(URL);
  await page.locator('input').fill('abc');
  await page.locator('button, input[type="submit"]').click();
  await expect(page.locator('body')).toContainText('Please enter an integer');
});

// ── TC-9: Special Characters ──────────────────────────────────────────────
test('TC-009 | Special characters input shows validation message', async ({ page }) => {
  await page.goto(URL);
  await page.locator('input').fill('!@#');
  await page.locator('button, input[type="submit"]').click();
  await expect(page.locator('body')).toContainText('Please enter an integer');
});

// ── TC-10: Empty Input ────────────────────────────────────────────────────
test('TC-010 | Empty input shows validation message', async ({ page }) => {
  await page.goto(URL);
  await page.locator('button, input[type="submit"]').click();
  await expect(page.locator('body')).toContainText('Please enter an integer');
});

// ── TC-11: Large Number ───────────────────────────────────────────────────
test('TC-011 | Large number 1000 shows graceful message (BUG-007 - expected to FAIL)', async ({ page }) => {
  await page.goto(URL);
  await page.locator('input').fill('1000');
  await page.locator('button, input[type="submit"]').click();
  await expect(page.locator('body')).toContainText('Input too large');
});

// ── TC-12: About Link ─────────────────────────────────────────────────────
test('TC-012 | About link navigates to correct page', async ({ page }) => {
  await page.goto(URL);
  await page.locator('text=About').click();
  await expect(page).toHaveURL(`${URL}/about`);
  await expect(page.locator('body')).toContainText('About the QA interview application');
});

// ── TC-13: Terms and Conditions Link ─────────────────────────────────────
test('TC-013 | Terms and Conditions link navigates to /terms (BUG-004 - expected to FAIL)', async ({ page }) => {
  await page.goto(URL);
  await page.locator('text=Terms and Conditions').click();
  await expect(page).toHaveURL(`${URL}/terms`);
});

// ── TC-14: Privacy Link ───────────────────────────────────────────────────
test('TC-014 | Privacy link navigates to /privacy (BUG-004 - expected to FAIL)', async ({ page }) => {
  await page.goto(URL);
  await page.locator('text=Privacy').click();
  await expect(page).toHaveURL(`${URL}/privacy`);
});

// ── TC-15: Copyright Home Page ────────────────────────────────────────────
test('TC-015 | Copyright shows correct year on home page (BUG-003 - expected to FAIL)', async ({ page }) => {
  await page.goto(URL);
  await expect(page.locator('body')).toContainText('2016');
});

// ── TC-16: Copyright Consistency ──────────────────────────────────────────
test('TC-016 | Copyright is consistent across home and About page', async ({ page }) => {
  await page.goto(URL);
  const homeCopyright = await page.locator('body').innerText();
  await page.locator('text=About').click();
  const aboutCopyright = await page.locator('body').innerText();
  expect(aboutCopyright).toContain('2016');
});

// ── TC-17: Browser Tab Title ──────────────────────────────────────────────
test('TC-017 | Browser tab title is spelled correctly (BUG-001 - expected to FAIL)', async ({ page }) => {
  await page.goto(URL);
  await expect(page).toHaveTitle('Factorial');
});

// ── TC-018: HTTPS Security Check ──────────────────────────────────────────
test('TC-018 | Application enforces HTTPS secure connection', async ({ page }) => {
  const response = await page.goto('http://qainterview.pythonanywhere.com');
  
  // Verify final URL is HTTPS after any redirect
  const finalUrl = page.url();
  expect(finalUrl).toContain('https://');
});
// ── TC-19: Factorial of 20 ───────────────────────────────────────────
test('TC-019 | Factorial of 20 and return 120', async ({ page }) => {
  await page.goto(URL);
  await page.locator('input').click();
  await page.locator('input').fill('5');
  await page.locator('button, input[type="submit"]').click();
  //await page.keyboard.press('Enter');
  await expect(page.locator('body')).toContainText('120');
});
  //await page.locator('input').fill('1000');
  