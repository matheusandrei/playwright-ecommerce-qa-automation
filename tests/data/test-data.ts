import type { CustomerDetails } from '../../pages/checkout.page';

export const users = {
  standard: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  invalid: {
    username: 'unknown_user',
    password: 'incorrect_password',
  },
};

export const products = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
};

export const customer: CustomerDetails = {
  firstName: 'Alex',
  lastName: 'Morgan',
  postalCode: '10001',
};
