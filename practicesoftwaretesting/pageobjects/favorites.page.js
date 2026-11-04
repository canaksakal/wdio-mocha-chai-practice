const { $, $$, browser } = require("@wdio/globals");
const Page = require("./page");

class FavoritesPage extends Page {
  get favoriteCards() {
    return $$('[data-test^="favorite-"]');
  }

  get favoriteNames() {
    return $$('[data-test="product-name"]');
  }

  get deleteButtons() {
    return $$('[data-test="delete"]');
  }

  async openFavorites() {
    await this.open("/account/favorites");
    await this.pageTitle.waitForDisplayed();

    await browser
      .waitUntil(async () => (await this.favoriteCards).length > 0, {
        timeout: 5000,
      })
      .catch(() => {});
  }

  async getFavoriteCards() {
    const cards = await this.favoriteCards;
    const favorites = [];

    for (const card of cards) {
      const name = await card.$('[data-test="product-name"]');

      favorites.push({
        product: (await name.getText()).trim(),
        card,
      });
    }

    return favorites;
  }

  async getFavorites() {
    const favorites = await this.getFavoriteCards();
    return favorites.map((favorite) => favorite.product);
  }

  async removeFromFavorites(productName) {
    const favorites = await this.getFavoriteCards();
    const favorite = favorites.find((item) => item.product === productName);

    if (!favorite) return;
    await favorite.card.$('[data-test="delete"]').click();
    await browser.waitUntil(
      async () => {
        const cards = await this.favoriteCards;

        for (const card of cards) {
          const name = await card.$('[data-test="product-name"]');

          if ((await name.getText()).trim() === productName) {
            return false;
          }
        }

        return true;
      },
      {
        timeoutMsg: `"${productName}" was not removed from favorites`,
      },
    );
  }
}

module.exports = new FavoritesPage();
