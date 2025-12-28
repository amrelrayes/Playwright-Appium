
import type { Browser } from 'webdriverio';
import { expect } from 'chai';

export class AppPage {
  constructor(private driver: Browser) {}

  async tapByText(text: string) {
    const el = await this.driver.$(`android=new UiSelector().text("${text}")`);
    await el.click();
  }

  async assertTitleVisible(text: string) {
    const el = await this.driver.$(`android=new UiSelector().text("${text}")`);
    expect(await el.isDisplayed()).to.equal(true);
  }
}

export default AppPage;
