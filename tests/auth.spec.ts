import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { users } from './data/test-data';

test.describe('Authentication', () => {
  test('@smoke accepts valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.signIn(users.standard.username, users.standard.password);

    await expect(page).toHaveURL(/inventory\.html$/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
  });

  test('@smoke rejects invalid credentials with clear feedback', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.signIn(users.invalid.username, users.invalid.password);

    await loginPage.expectError('Username and password do not match');
    await expect(page).toHaveURL(/\/$/);
  });
});
