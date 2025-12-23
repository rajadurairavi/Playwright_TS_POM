import { Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage{


constructor(page: Page){

    super(page);

}

  // Locators
  usernameInput = this.page.locator('#username'); // replace with real locator
  passwordInput = this.page.locator('#password');
  UserType = this.page.getByText(' User');
  TermsAndConditionsButton = this.page.getByText('I Agree to the ')
  SigninButton = this.page.locator('#signInBtn')

    // Actions
  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    //await this.UserType.click();
    await this.TermsAndConditionsButton.click();
    await this.SigninButton.click()
  }
}












