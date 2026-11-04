const ProductPage = require("../pageobjects/product.page");
const FavoritesPage = require("../pageobjects/favorites.page");

async function ensureInFavorites(productName) {
  await FavoritesPage.openFavorites();

  const favorites = await FavoritesPage.getFavorites();

  if (favorites.includes(productName)) return;

  await ProductPage.openProductDetails(productName);
  await ProductPage.addToFavorites();

  await ProductPage.getNotificationText();
  await ProductPage.waitForNotificationToDisappear();
}

module.exports = {
  ensureInFavorites,
};
