export function CartReducer(state, action) {
  const { type, payload } = action;
  console.log("CartReducer called with action:", action);
  switch (type) {
    case "ADD_TO_CART":
      return {
        ...state,
        cartList: [...state.cartList, payload.product],
        total: payload.total
      };
    case "REMOVE_FROM_CART":
      return {
        ...state,
        cartList: state.cartList.filter((product) => product.id !== payload.productId),
        total: payload.total
      };
    case "CLEAR_CART":
      return {
        ...state,
        cartList: [],
        total: 0
      };
    default:
      return state;
  }
}
