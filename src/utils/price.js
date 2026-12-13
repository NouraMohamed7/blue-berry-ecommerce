// Prices in this demo are shown in one currency everywhere. The catalogue is
// priced in Egyptian pounds, so that is what the cart and the cards use.
export const CURRENCY = "EGP";

export const formatPrice = (value) => {
  const amount = Number(value);
  return `${Number.isFinite(amount) ? amount.toFixed(2) : "0.00"} ${CURRENCY}`;
};

// The local catalogue rates products out of 100 and the public demo API rates
// them out of 5, so show both on the same scale.
export const formatRating = (value) => {
  const rating = Number(value) || 0;
  const outOfFive = rating > 5 ? rating / 20 : rating;
  return `${outOfFive.toFixed(1)} / 5`;
};
