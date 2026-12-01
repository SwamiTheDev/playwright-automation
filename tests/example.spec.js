import { test, expect } from "@playwright/test";

// testing title section
test.describe("sample Test", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("http://localhost:3000/login");
  });

  //fill,clear,press
  test("Check the values on fields", async ({ page }) => {
    // username validation
    await page
      .getByLabel("Username")
      .pressSequentially("Swaminathan", { delay: 200 });
    await expect(page.getByLabel("Username")).toHaveValue("Swaminathan");

    // password Validation

    await page
      .getByLabel("Password")
      .pressSequentially("1234556", { delay: 200 });
    await expect(page.getByLabel("Password")).toHaveValue("1234556");
  });

  // check the checkbox;

  test("Check the checkbox", async ({ page }) => {
    const newsletter = page.getByLabel("Subscribe to newsletter");

    await expect(newsletter).toBeChecked();
    await newsletter.uncheck();
    await expect(newsletter).not.toBeChecked();

    await page.getByLabel("Accept terms").check();
    await expect(page.getByLabel("Accept terms")).toBeChecked();
  });

  // chekc the radio

  test("checked the radio button", async ({ page }) => {
    await page.getByRole("radio", { name: "Male", exact: true }).check();
    await expect(
      page.getByRole("radio", { name: "Male", exact: true }),
    ).toBeChecked();
  });
});
