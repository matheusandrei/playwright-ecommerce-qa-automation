import { test } from '@playwright/test';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';
import { InventoryPage } from '../pages/inventory.page';
import { LoginPage } from '../pages/login.page';
import { customer, products, users } from './data/test-data';

test.describe('Checkout', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.signIn(users.standard.username, users.standard.password);
    await new InventoryPage(page).addProduct(products.backpack);
    await new InventoryPage(page).openCart();
    await new CartPage(page).startCheckout();
  });

  test('@regression completes an order with valid customer details', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.enterCustomerDetails(customer);
    await checkoutPage.finishOrder();
    await checkoutPage.expectOrderComplete();
  });

  test('@regression requires customer details before order review', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await page.getByRole('button', { name: 'Continue' }).click();
    await checkoutPage.expectRequiredFieldError();
  });
});
