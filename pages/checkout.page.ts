import { expect, type Page } from '@playwright/test';

export type CustomerDetails = {
  firstName: string;
  lastName: string;
  postalCode: string;
};

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  async enterCustomerDetails(details: CustomerDetails): Promise<void> {
    await this.page.getByPlaceholder('First Name').fill(details.firstName);
    await this.page.getByPlaceholder('Last Name').fill(details.lastName);
    await this.page.getByPlaceholder('Zip/Postal Code').fill(details.postalCode);
    await this.page.getByRole('button', { name: 'Continue' }).click();
  }

  async finishOrder(): Promise<void> {
    await this.page.getByRole('button', { name: 'Finish' }).click();
  }

  async expectOrderComplete(): Promise<void> {
    await expect(this.page.getByText('Thank you for your order!')).toBeVisible();
  }

  async expectRequiredFieldError(): Promise<void> {
    await expect(this.page.locator('[data-test="error"]')).toContainText('First Name is required');
  }
}
