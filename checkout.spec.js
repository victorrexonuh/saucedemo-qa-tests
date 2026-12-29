const { test, expect } = require('@playwright/test');

// slows each action so the run can be recorded
test.use({ launchOptions: { slowMo: 800 } });

async function login(page, user = 'standard_user', pass = 'secret_sauce') {
  await page.goto('https://www.saucedemo.com');
  await page.locator('#user-name').fill(user);
  await page.locator('#password').fill(pass);
  await page.locator('#login-button').click();
}

test('TC03 complete purchase', async ({ page }) => {
  await login(page);
  await page.locator('#add-to-cart-sauce-labs-backpack').click();
  await page.locator('.shopping_cart_link').click();
  await page.locator('#checkout').click();
  await page.locator('#first-name').fill('Amina');
  await page.locator('#last-name').fill('Bello');
  await page.locator('#postal-code').fill('820001');
  await page.locator('#continue').click();
  await page.locator('#finish').click();
  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
});

test('TC14 wrong password is rejected', async ({ page }) => {
  await login(page, 'standard_user', 'wrong123');
  await expect(page.locator('[data-test="error"]')).toContainText('do not match');
});

test('TC15 locked out user is rejected', async ({ page }) => {
  await login(page, 'locked_out_user');
  await expect(page.locator('[data-test="error"]')).toContainText('locked out');
});

// Fails if the app lets you start checkout with nothing in the cart
test('TC11 empty cart cannot check out', async ({ page }) => {
  await login(page);
  await page.locator('.shopping_cart_link').click();
  await page.locator('#checkout').click();
  await expect(page).toHaveURL(/cart\.html/);
});

async function openCheckout(page, user) {
  await login(page, user);
  await page.locator('#add-to-cart-sauce-labs-backpack').click();
  await page.locator('.shopping_cart_link').click();
  await page.locator('#checkout').click();
}

async function submitDetails(page, first, last, zip) {
  await page.locator('#first-name').fill(first);
  await page.locator('#last-name').fill(last);
  await page.locator('#postal-code').fill(zip);
  await page.locator('#continue').click();
}

test('TC07 whitespace-only details are rejected', async ({ page }) => {
  await openCheckout(page);
  await submitDetails(page, '   ', '   ', '   ');
  await expect(page).toHaveURL(/checkout-step-one/);
});

test('TC10 invalid postal code is rejected', async ({ page }) => {
  await openCheckout(page);
  await submitDetails(page, 'Amina', 'Bello', '!@#$');
  await expect(page).toHaveURL(/checkout-step-one/);
});

test('TC18 problem_user fields keep their own text', async ({ page }) => {
  await openCheckout(page, 'problem_user');
  await page.locator('#first-name').pressSequentially('Amina');
  await page.locator('#last-name').pressSequentially('Bello');
  await expect(page.locator('#first-name')).toHaveValue('Amina');
  await expect(page.locator('#last-name')).toHaveValue('Bello');
});
