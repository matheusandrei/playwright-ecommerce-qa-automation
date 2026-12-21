import { expect, type Page } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}

  item(name: string) {
    return this.page.locator('.cart_item').filter({ hasText: name });
  }

  async expectItem(name: string): Promise<void> {
    await expect(this.item(name)).toBeVisible();
  }

  async expectEmpty(): Promise<void> {
    await expect(this.page.locator('.cart_item')).toHaveCount(0);
  }

  async removeItem(name: string): Promise<void> {
    await this.item(name).getByRole('button', { name: 'Remove' }).click();
  }

  async continueShopping(): Promise<void> {
    await this.page.getByRole('button', { name: 'Continue Shopping' }).click();
  }

  async startCheckout(): Promise<void> {
    await this.page.getByRole('button', { name: 'Checkout' }).click();
  }
}
