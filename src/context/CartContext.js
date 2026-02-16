import { createContext, useContext, useReducer } from "react";
import { CartReducer } from "../reducer";

const cartInitialState = {
  cartList: [],
  total: 0,
};

const CartContext = createContext(cartInitialState);

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(CartReducer, cartInitialState);

  function addToCart(product) {
    let total = state.total + product.price;
    dispatch({ type: "ADD_TO_CART", payload: { product, total } });
  }

  function removeFromCart(product) {
    let total = state.total - product.price;
    dispatch({ type: "REMOVE_FROM_CART", payload: { productId: product.id, total } });
  }

  function clearCart() {
    dispatch({ type: "CLEAR_CART" });
  }

  const value = {
    ...state,
    addToCart,
    removeFromCart,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  return context;
};
