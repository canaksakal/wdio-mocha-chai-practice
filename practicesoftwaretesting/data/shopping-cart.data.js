module.exports = {
  successfulAdditions: [
    {
      product: "Pliers",
      quantity: 1,
      successMessage: "Product added to shopping cart.",
    },
    {
      product: "Pliers",
      quantity: 99,
      successMessage: "Product added to shopping cart.",
    },
  ],

  failedAdditions: [
    {
      product: "Pliers",
      quantity: 100,
      errorMessage: "You can order at most 99 of this product.",
    },
  ],
};
