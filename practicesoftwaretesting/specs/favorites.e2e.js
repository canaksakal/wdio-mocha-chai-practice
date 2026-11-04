const chai = require("chai");
const { browser, expect: expectWdio } = require("@wdio/globals");

chai.should();

const LoginPage = require("../pageobjects/login.page");
const ProductPage = require("../pageobjects/product.page");
const FavoritesPage = require("../pageobjects/favorites.page");

const { validCredentials } = require("../data/user.data");
const {
  successfulAdditions,
  duplicateAdditions,
} = require("../data/favorites.data");

const { clearSession } = require("../helpers/session.helper");
const { ensureInFavorites } = require("../helpers/favorites.helper");

const [validUser] = validCredentials;

describe("Feature: Favorites", () => {
  beforeEach(async () => {
    await clearSession();
    await LoginPage.loginAs(validUser);
  });

  successfulAdditions.forEach(({ product, successMessage }) => {
    it(`Adding "${product}" to favorites successfully`, async () => {
      await FavoritesPage.openFavorites();
      await FavoritesPage.removeFromFavorites(product);
      (await FavoritesPage.getFavorites()).should.not.include(product);

      await ProductPage.openProductDetails(product);
      await ProductPage.addToFavorites();

      const message = await ProductPage.getNotificationText();
      message.toLowerCase().should.contain(successMessage.toLowerCase());

      await FavoritesPage.openFavorites();
      (await FavoritesPage.getFavorites()).should.include(product);
    });
  });

  duplicateAdditions.forEach(({ product, errorMessage }) => {
    it(`Adding "${product}" to favorites which is already added`, async () => {
      await ensureInFavorites(product);
      await FavoritesPage.openFavorites();

      (await FavoritesPage.getFavorites()).should.include(product);

      await ProductPage.openProductDetails(product);
      await ProductPage.addToFavorites();

      const message = await ProductPage.getNotificationText();
      message.toLowerCase().should.contain(errorMessage.toLowerCase());
    });
  });
});
