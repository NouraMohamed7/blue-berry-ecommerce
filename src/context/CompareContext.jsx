import { createContext, useState } from "react";
import toast from "react-hot-toast";
// eslint-disable-next-line react-refresh/only-export-components
export const compareContext = createContext();

export const CompareContextProvider = ({ children }) => {

const [proForComparison , setProForComparison ]=useState([])

  const AddToCompare = (ele) => {
    if (!ele?.title) return;

    setProForComparison((current) => {
      if (current.some((p) => p.title === ele.title)) return current;
      toast.success(` ${ele.title} add to compare page`);
      return [...current, ele];
    });
  };



  const RemoveFromCompare = (title) => {
   const arr = proForComparison.filter(p => p.title!==title )
   setProForComparison(arr)
  };

  return (
    <compareContext.Provider
      value={{ AddToCompare, proForComparison, RemoveFromCompare }}
    >
      {children}
    </compareContext.Provider>
  );
};