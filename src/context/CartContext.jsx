import { createContext, useContext, useEffect, useState } from "react";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { displayProductContext } from "./DisplayProductsContext";

// eslint-disable-next-line react-refresh/only-export-components
export const cartContext = createContext();

const CART_KEY = "cart";
const MAX_AMOUNT = 99;

// Every cart entry keeps a copy of the product details, so the total still adds
// up when the catalogue is fetched again or the product came from a category
// endpoint that is not loaded any more.
const toCartEntry = (product, amount) => ({
  title: product.title,
  price: Number(product.price) || 0,
  img: product.img ?? product.thumbnail ?? product.images?.[0] ?? "",
  category: product.category ?? "",
  stock: Number(product.stock ?? product.count ?? 0),
  amount,
});

const limitFor = (entry) =>
  entry.stock > 0 ? Math.min(entry.stock, MAX_AMOUNT) : MAX_AMOUNT;

export const CartContextProvider = ({ children }) => {
  const { products } = useContext(displayProductContext);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    let stored = [];
    try {
      stored = JSON.parse(localStorage.getItem(CART_KEY)) ?? [];
    } catch {
      stored = [];
    }
    if (!Array.isArray(stored)) stored = [];

    // The first version of the cart saved entries as { "product title": 2 }.
    // Convert them instead of throwing an old cart away.
    setCart(
      stored
        .map((item) => {
          if (!item || typeof item !== "object") return null;
          if (typeof item.title === "string") {
            return { ...item, amount: Number(item.amount) || 1 };
          }
          const [title] = Object.keys(item);
          if (!title) return null;
          return { title, amount: Number(item[title]) || 1 };
        })
        .filter(Boolean)
    );
  }, []);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  const AddToMyCart = (product) => {
    const item =
      typeof product === "string"
        ? products?.find((one) => one.title === product)
        : product;

    if (!item?.title) {
      toast.error("This product is not available right now");
      return;
    }

    const existing = cart.find((entry) => entry.title === item.title);

    if (existing) {
      const limit = limitFor(existing);
      if (existing.amount >= limit) {
        toast.error(`Only ${limit} left of ${item.title}`);
        return;
      }
      setCart(
        cart.map((entry) =>
          entry.title === item.title
            ? { ...entry, amount: entry.amount + 1 }
            : entry
        )
      );
      toast.success(`Successfully add ${item.title} (${existing.amount + 1})`);
      return;
    }

    Swal.fire({
      title: `The ${item.title} add to your Cart `,
      icon: "success",
      showConfirmButton: false,
      timer: 1400,
    });
    setCart([...cart, toCartEntry(item, 1)]);
  };

  const RemoveFromMyCart = (title) => {
    const entry = cart.find((item) => item.title === title);
    if (!entry) return;

    if (entry.amount > 1) {
      setCart(
        cart.map((item) =>
          item.title === title ? { ...item, amount: item.amount - 1 } : item
        )
      );
      toast.success(`Remove of ${title} to ${entry.amount - 1}`);
      return;
    }

    Swal.fire({
      title: `Are you sure you want to remove ${title}?`,
      text: "This is the last item in your cart.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, remove it!",
    }).then((result) => {
      if (result.isConfirmed) {
        setCart((current) => current.filter((item) => item.title !== title));
        Swal.fire("Deleted!", `${title} has been removed.`, "success");
      }
    });
  };

  const HandelChangeAmount = (e, title) => {
    const entry = cart.find((item) => item.title === title);
    if (!entry) return;

    const typed = Number(e.target.value);
    const limit = limitFor(entry);
    const amount = Number.isFinite(typed)
      ? Math.min(Math.max(1, Math.trunc(typed)), limit)
      : 1;

    setCart(
      cart.map((item) => (item.title === title ? { ...item, amount } : item))
    );
  };

  return (
    <cartContext.Provider
      value={{
        AddToMyCart,
        cart,
        RemoveFromMyCart,
        HandelChangeAmount,
      }}
    >
      {children}
    </cartContext.Provider>
  );
};
