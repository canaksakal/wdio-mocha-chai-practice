const { browser } = require("@wdio/globals");

async function clearSession() {
  await browser.url("/");

  await browser.execute(() => {
    window.sessionStorage.clear();
    window.localStorage.clear();
  });

  await browser.deleteCookies();
  await browser.refresh();
}

module.exports = {
  clearSession,
};
