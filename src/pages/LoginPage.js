import { expect } from "@playwright/test";

export class LoginPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "Login", exact: true });
    this.username = page.getByLabel("username");
    this.password = page.getByLabel("password");
    this.loginBtn = page.getByRole("button", { name: "Login", exact: true });
    this.error = page.getByRole("alert");
  }

  async goto() {
    await this.page(page.goto);
  }

  async login(user, pass) {}
}
