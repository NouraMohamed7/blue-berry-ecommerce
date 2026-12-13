import { useEffect, useRef, useState } from "react";
import { createContext } from "react";
import axios from "axios";
import { allProducts, spacificCategory } from "../common/ProductJson";

// eslint-disable-next-line react-refresh/only-export-components
export const displayProductContext = createContext();

const PRODUCTS_URL = "https://dummyjson.com/products";
const CATEGORIES_URL = "https://dummyjson.com/products/categories";

export const DisplayProductContextProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [flexDir, setFlexDir] = useState("row");
  const [sort, setSort] = useState("Default");
  const [catName, setCatName] = useState([]);
  const [namesOfCategory, setNamesOfCategory] = useState([]);
  const [proOfCategory, setProOfCategory] = useState([]);
  const [loading, setLoading] = useState(true);

  // The unsorted list, so choosing "Default" again does not need a new request.
  const defaultProducts = useRef(allProducts);

  const allData = async () => {
    try {
      const { data } = await axios.get(PRODUCTS_URL);
      const merged = allProducts.concat(data?.products ?? []);
      defaultProducts.current = merged;
      setProducts(merged);
    } catch {
      // The 24 products that ship with the app still work when the public
      // demo API is unreachable.
      defaultProducts.current = allProducts;
      setProducts(allProducts);
    }
  };

  const NamesOfCategoryApi = async () => {
    try {
      const { data } = await axios.get(CATEGORIES_URL);
      setNamesOfCategory(Array.isArray(data) ? data : []);
    } catch {
      setNamesOfCategory([]);
    }
  };

  const ProductaOfCategoryApi = async (Api) => {
    try {
      const { data } = await axios.get(Api);
      setProOfCategory(data?.products ?? []);
    } catch {
      setProOfCategory([]);
    }
  };

  const ProductsOfCategoryJson = (index) => {
    setProOfCategory(spacificCategory[index]?.products ?? []);
  };

  const handleDirection = (dir) => {
    setFlexDir(dir);
  };

  const handelSortingData = (e) => {
    const val = e.target.value;
    const byTitle = (a, b) => (a?.title ?? "").localeCompare(b?.title ?? "");

    switch (val) {
      case "Name(A-Z)":
        setProducts([...products].sort(byTitle));
        break;

      case "Name(Z-A)":
        setProducts([...products].sort((a, b) => byTitle(b, a)));
        break;

      case "price(Heigh-Low)":
        setProducts(
          [...products].sort((a, b) => Number(b?.price) - Number(a?.price))
        );
        break;

      case "price(Low-Heigh)":
        setProducts(
          [...products].sort((a, b) => Number(a?.price) - Number(b?.price))
        );
        break;

      default:
        setProducts(defaultProducts.current);
    }

    setSort(val);
  };

  const handelCategoryName = (e) => {
    const { value, checked } = e.target;

    setCatName((current) =>
      checked ? [...current, value] : current.filter((cat) => cat !== value)
    );
  };

  useEffect(() => {
    Promise.all([allData(), NamesOfCategoryApi()]).finally(() =>
      setLoading(false)
    );
  }, []);

  return (
    <displayProductContext.Provider
      value={{
        products,
        flexDir,
        handleDirection,
        sort,
        handelSortingData,
        handelCategoryName,
        catName,
        namesOfCategory,
        ProductaOfCategoryApi,
        ProductsOfCategoryJson,
        proOfCategory,
        loading,
      }}
    >
      {children}
    </displayProductContext.Provider>
  );
};
