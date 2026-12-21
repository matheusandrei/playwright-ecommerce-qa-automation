import { expect, test } from '@playwright/test';
import { CartPage } from '../pages/cart.page';
import { InventoryPage } from '../pages/inventory.page';
import { LoginPage } from '../pages/login.page';
import { products, users } from './data/test-data';

test.describe('Shopping cart', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.signIn(users.standard.username, users.standard.password);
  });

  test('@smoke adds a product and shows the cart count', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addProduct(products.backpack);

    await expect(inventoryPage.cartBadge).toHaveText('1');
    await inventoryPage.openCart();
    await new CartPage(page).expectItem(products.backpack);
  });

  test('@regression removes a product and leaves the cart empty', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addProduct(products.bikeLight);
    await inventoryPage.openCart();

    const cartPage = new CartPage(page);
    await cartPage.expectItem(products.bikeLight);
    await cartPage.removeItem(products.bikeLight);
    await cartPage.expectEmpty();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);
  });
});
