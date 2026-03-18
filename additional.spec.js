const { test, expect } = require('@playwright/test');

const URL = 'https://qainterview.pythonanywhere.com';

// ════════════════════════════════════════════════════════════════════════════
// TEST 1 — Form Validation Styling
// Verify input border turns red when invalid input is entered
// ════════════════════════════════════════════════════════════════════════════
// ════════════════════════════════════════════════════════════════════════════
// TEST 1 — Form Validation Styling
// Verify input border turns red when invalid input is entered
// ════════════════════════════════════════════════════════════════════════════
test('ADD-001 | Form validation styling — input border turns red on invalid input', async ({ page }) => {
  await page.goto(URL);

  // Check border BEFORE submitting — should be default
  const borderBefore = await page.locator('input').getAttribute('style');
  console.log('Border BEFORE:', borderBefore);

  // Enter invalid input and submit
  await page.locator('input').fill('abc');
  await page.locator('button, input[type="submit"]').click();

  // Check border AFTER submitting — should be red
  const borderAfter = await page.locator('input').getAttribute('style');
  console.log('Border AFTER:', borderAfter);

  // Verify red border style is applied after invalid input
  expect(borderAfter).toContain('red');
});

// ════════════════════════════════════════════════════════════════════════════
// TEST 2 — Factorial of 12
// 12! = 479001600
// ════════════════════════════════════════════════════════════════════════════
test('ADD-002 | Factorial of 12 returns correct result 479001600', async ({ page }) => {
  await page.goto(URL);

  await page.locator('input').fill('12');
  await page.locator('button, input[type="submit"]').click();

  // Verify correct result displayed
  await expect(page.locator('body')).toContainText('479001600');
});

// ════════════════════════════════════════════════════════════════════════════
// TEST 3 — API Call Headers & Parameters
// Intercept the POST request to /factorial and verify:
// - Correct URL endpoint
// - Correct method (POST)
// - Correct parameter (number=12)
// - Content-Type header is set
// ════════════════════════════════════════════════════════════════════════════
test('ADD-003 | API call is made with correct headers and parameters', async ({ page }) => {
  await page.goto(URL);

  // Capture the API request
  const [request] = await Promise.all([
    page.waitForRequest(req =>
      req.url().includes('/factorial') && req.method() === 'POST'
    ),
    page.locator('input').fill('12'),
    page.locator('button, input[type="submit"]').click(),
  ]);

  // Verify endpoint
  expect(request.url()).toContain('/factorial');

  // Verify method is POST
  expect(request.method()).toBe('POST');

  // Verify correct parameter sent
  const postData = request.postData();
  expect(postData).toContain('number=12');

  // Verify Content-Type header
  const headers = request.headers();
  expect(headers['content-type']).toContain('application/x-www-form-urlencoded');
});
