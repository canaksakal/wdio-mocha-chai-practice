const chai = require("chai");
const { browser, expect: expectWdio } = require("@wdio/globals");

chai.should();

const ProductPage = require("../pageobjects/product.page");
const CartPage = require("../pageobjects/cart.page");
const { clearSession } = require("../helpers/session.helper");
const {
  successfulAdditions,
  failedAdditions,
} = require("../data/shopping-cart.data");

describe("Feature: Shopping cart", () => {
  beforeEach(async () => {
    await clearSession();
    await expectWdio(CartPage.cartLink).not.toBeDisplayed();
  });

  successfulAdditions.forEach(({ product, quantity, successMessage }) => {
    it(`User adds ${quantity} units of "${product}" to the cart successfully`, async () => {

      await ProductPage.openProductDetails(product);
      await ProductPage.addToCart(quantity);
      const message = await ProductPage.getNotificationText();
      message.toLowerCase().should.contain(successMessage.toLowerCase());
      await CartPage.openCart();
      const items = await CartPage.getCartItems();
      const item = items.find((i) => i.product === product);
      chai.expect(item, `"${product}" should be in the cart`).to.exist;
      item.quantity.should.equal(quantity);

    });
  });

  failedAdditions.forEach(({ product, quantity, errorMessage }) => {
    it(`User adds too many units (${quantity}) of "${product}" and it fails`, async () => {

      await ProductPage.openProductDetails(product);
      await ProductPage.addToCart(quantity);
      const message = await ProductPage.getNotificationText();
      message.toLowerCase().should.contain(errorMessage.toLowerCase());
      await CartPage.openCart();
      const items = await CartPage.getCartItems();
      items.map((i) => i.product).should.not.include(product);
    });
  });
});
