import { test as base, expect } from "@playwright/test";

export const test = base.extend({
  loginPage: async ({ page }, use) => {
    await page.goto("http://localhost:3000/login");
    await use(page);
  },
});

export { expect };
