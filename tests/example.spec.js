// login.spec.js (Playwright)
// Assumes baseURL is set in playwright.config.js and the Login page is at /login
import { test, expect } from "@playwright/test";

const VALID_USER = "user123";
const VALID_PASS = "123456";

test.describe("Login page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test("shows error when fields are empty", async ({ page }) => {
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page.getByRole("alert")).toHaveText(
      "Username and password required",
    );
  });

  test("shows error for invalid credentials", async ({ page }) => {
    await page.getByLabel("Username").fill("wrong");
    await page.getByLabel("Password", { exact: true }).fill("wrongpass");
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page.getByRole("alert")).toHaveText("Invalid credentials");
  });

  test("logs in with valid credentials and goes to dashboard", async ({
    page,
  }) => {
    await page.getByLabel("Username").fill(VALID_USER);
    await page.getByLabel("Password", { exact: true }).fill(VALID_PASS);
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page).toHaveURL(/\/dashboard/);
  });

  test("show password checkbox toggles input type", async ({ page }) => {
    const password = page.getByLabel("Password", { exact: true });
    await expect(password).toHaveAttribute("type", "password");

    await page.getByLabel("Show password").check();
    await expect(password).toHaveAttribute("type", "text");

    await page.getByLabel("Show password").uncheck();
    await expect(password).toHaveAttribute("type", "password");
  });

  test("remember me saves username for next visit", async ({ page }) => {
    await page.getByLabel("Username").fill(VALID_USER);
    await page.getByLabel("Password", { exact: true }).fill(VALID_PASS);
    await page.getByLabel("Remember me").check();
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page).toHaveURL(/\/dashboard/);

    await page.goto("/login");
    await expect(page.getByLabel("Username")).toHaveValue(VALID_USER);
    await expect(page.getByLabel("Remember me")).toBeChecked();
  });

  test("without remember me, username is not saved", async ({ page }) => {
    await page.getByLabel("Username").fill(VALID_USER);
    await page.getByLabel("Password", { exact: true }).fill(VALID_PASS);
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page).toHaveURL(/\/dashboard/);

    await page.goto("/login");
    await expect(page.getByLabel("Username")).toHaveValue("");
  });
});
