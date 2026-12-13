import { useContext } from "react";
import { cartContext } from "../context/CartContext";
import { displayProductContext } from "../context/DisplayProductsContext";

// One place for the money rules, so the cart drawer and the cart page always
// show the same numbers.
export const DISCOUNT_RATE = 0.03;
export const DELIVERY_FEE = 10;

function UseCart() {
  const { cart, RemoveFromMyCart, HandelChangeAmount } = useContext(cartContext);
  const { products } = useContext(displayProductContext);

  const cart_products = cart.map((entry) => {
    const product = products?.find((one) => one.title === entry.title);
    return { ...(product ?? {}), ...entry };
  });

  const subTotall = cart_products.reduce(
    (total, item) =>
      total + (Number(item.price) || 0) * (Number(item.amount) || 0),
    0
  );

  const discount = subTotall * DISCOUNT_RATE;
  const t_after_disc = cart_products.length
    ? subTotall - discount + DELIVERY_FEE
    : 0;

  return {
    cart_products,
    RemoveFromMyCart,
    HandelChangeAmount,
    products,
    cart,
    subTotall,
    discount,
    t_after_disc,
  };
}

export default UseCart;
