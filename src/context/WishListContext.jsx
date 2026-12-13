import { createContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

// eslint-disable-next-line react-refresh/only-export-components
export const wishListContext = createContext();

export const WishListContextProvider = ({ children }) => {
  const [proFavourite, setProFavourite] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("wishcart");
    if (stored) {
      try {
        setProFavourite(JSON.parse(stored));
      } catch {
        setProFavourite([]);
      }
    }
  }, []);

  const AddToWishlist = (ele) => {
    if (!ele?.title) return;

    setProFavourite((current) => {
      const list = Array.isArray(current) ? current : [];
      if (list.some((p) => p.title === ele.title)) return list;
      toast.success(`${ele?.title} added to wishlist page`);
      return [...list, ele];
    });
  };

  const RemoveFromWishlist = (title) => {
    const arr = proFavourite.filter((p) => p.title !== title);
    setProFavourite(arr);
  };

  useEffect(() => {
    localStorage.setItem("wishcart", JSON.stringify(proFavourite));
  }, [proFavourite]);

  return (
    <wishListContext.Provider
      value={{ proFavourite, AddToWishlist, RemoveFromWishlist }}
    >
      {children}
    </wishListContext.Provider>
  );
};
