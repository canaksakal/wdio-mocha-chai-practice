const { browser, $, $$ } = require("@wdio/globals");
const { expect } = require("chai");
const Page = require("./page");

class ProductPage extends Page {
  get searchInput() {
    return $('[data-test="search-query"]');
  }
  get searchSubmit() {
    return $('[data-test="search-submit"]');
  }
  get productCardNames() {
    return $$('[data-test="product-name"]');
  }
  get quantityInput() {
    return $('[data-test="quantity"]');
  }
  get addToCartButton() {
    return $('[data-test="add-to-cart"]');
  }
  get toast() {
    return $(
      "#toast-container [role='alert'], #toast-container .toast-message",
    );
  }
  get addToFavoritesButton() {
    return $('[data-test="add-to-favorites"]');
  }
  async addToFavorites() {
    await this.addToFavoritesButton.click();
  }
  async openProductDetails(productName) {
    await this.open("/");
    await this.searchInput.setValue(productName);
    await this.searchSubmit.click();

    let productCard;
    await browser.waitUntil(
      async () => {
        const names = await this.productCardNames;

        for (const name of names) {
          if ((await name.getText()).trim() === productName) {
            productCard = name;
            return true;
          }
        }
        return false;
      },
      {
        timeoutMsg: `Product "${productName}" was not found in search results`,
      },
    );

    await productCard.click();
    await this.addToCartButton.waitForDisplayed();
  }

  async addToCart(quantity) {
    await this.quantityInput.clearValue();
    await this.quantityInput.setValue(String(quantity));
    await this.addToCartButton.click();
  }

  async getNotificationText() {
    await this.toast.waitForDisplayed();
    return (await this.toast.getText()).trim();
  }

  async waitForNotificationToDisappear() {
    await this.toast.waitForDisplayed({
      reverse: true,
      timeout: 15000,
    });
  }
}

module.exports = new ProductPage();
