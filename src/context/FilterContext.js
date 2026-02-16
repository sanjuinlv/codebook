import { createContext, useContext, useReducer } from "react";
import { FilterReducer } from "../reducer/FilterReducer";

const filterIntitialState = {
  productList: [],
  inStockOnly: false,
  bestSellerOnly: false,
  sortBy: null,
  ratings: null,
};

const FilterContext = createContext(filterIntitialState);

export const FilterProvider = ({ children }) => {
  const [state, dispatch] = useReducer(FilterReducer, filterIntitialState);
  /* Function to set the initial product list */
  function initialProductList(products) {
    dispatch({
      type: "PRODUCT_LIST",
      payload: {
        products: products,
      },
    });
  }

  function bestSellers(products) {
    return state.bestSellerOnly ? products.filter((product) => product.best_seller === true): products;
  }

  function inStockOnly(products) {
    return state.inStockOnly ? products.filter((product) => product.in_stock === true): products;
  }

  function ratingFilter(products) {
    if (state.ratings === "4STARS_ABOVE") {
      return products.filter((product) => Math.floor(product.rating) >= 4);
    }
    if (state.ratings === "3STARS_ABOVE") {
      return products.filter((product) => Math.floor(product.rating) >= 3);
    }
    if (state.ratings === "2STARS_ABOVE") {
      return products.filter((product) => Math.floor(product.rating) >= 2);
    }
    if (state.ratings === "1STARS_ABOVE") {
      return products.filter((product) => Math.floor(product.rating) >= 1);
    }    
    return products;
  }

  function sortByPrice(products) {  
    if (state.sortBy === "PRICE_LOW_TO_HIGH") {
      return products.sort((a, b) => a.price - b.price);
    }
    if (state.sortBy === "PRICE_HIGH_TO_LOW") {
      return products.sort((a, b) => b.price - a.price);
    }
    return products;
  }

  const filteredProducts = sortByPrice(ratingFilter(inStockOnly(bestSellers(state.productList))));

  const value = {
    state,
    dispatch,
    products: filteredProducts,
    initialProductList,
  };

  return <FilterContext.Provider value={value}>{children}</FilterContext.Provider>;
};

export const useFilter = () => {
  const context = useContext(FilterContext);
  if (context === undefined) {
    throw new Error("useFilter must be used within a FilterProvider");
  }
  return context;
};
