import { expect } from "playwright/test";

export class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.getByLabel("Username");
    this.password = page.getByLabel("Password");
    this.loginBtn = page.getByRole("button", { name: "Login", exact: true });
    this.error = page.getByRole("alert");
  }

  async goto() {
    await this.page.goto("http://localhost:3000/login");
  }

  async expectError(message) {
    await expect(this.error).toHaveText(message);
  }
  async expectNoError() {
    await expect(this.error).toHaveCount(0);
  }
}
