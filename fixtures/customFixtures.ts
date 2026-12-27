import { test as base } from '@playwright/test';
import { loginpage } from '../pages/loginpage';

type CustomFixtures = {
  loginpage: loginpage;
};

export const test = base.extend<CustomFixtures>({
  loginpage: async ({ page }, use) => {
    await use(new loginpage(page));
  },
});

export { expect } from '@playwright/test';
