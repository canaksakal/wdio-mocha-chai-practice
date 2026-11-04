const { browser, $, $$ } = require("@wdio/globals");
const { expect } = require("chai");
const Page = require("./page");

class CartPage extends Page {
  get cartLink() {
    return $('[data-test="nav-cart"]');
  }
  get productTitles() {
    return $$('[data-test="product-title"]');
  }
  get productQuantities() {
    return $$('[data-test="product-quantity"]');
  }

  openCart(path = "/checkout") {
    return this.open(path);
  }

  // Cart rows are rendered asynchronously; an empty cart renders no rows at all
  async getCartItems(timeout = 5000) {
    await browser
      .waitUntil(async () => (await this.productTitles).length > 0, { timeout })
      .catch(() => {});

    const titles = await this.productTitles;
    const quantities = await this.productQuantities;

    const items = [];

    for (let i = 0; i < titles.length; i++) {
      items.push({
        product: (await titles[i].getText()).trim(),
        quantity: Number(await quantities[i].getValue()),
      });
    }

    return items;
  }
}

module.exports = new CartPage();
