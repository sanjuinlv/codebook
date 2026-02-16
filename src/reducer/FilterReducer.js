export function FilterReducer(state, action) {
  const { type, payload } = action;
 console.log("FilterReducer called with action:", action);
  switch (type) {
    case "PRODUCT_LIST":
      return { productList: payload.products};
    case "SORT_BY":
      return {
        ...state,
        sortBy: payload.sortBy,
      };
    case "RATINGS":
      return {
        ...state,
        ratings: payload.ratings,
      };
    case "TOGGLE_IN_STOCK":
      return {
        ...state,
        inStockOnly: payload.inStockOnly,
      };
    case "TOGGLE_BEST_SELLER":
      return {
        ...state,
        bestSellerOnly: payload.bestSellerOnly,
      };
    case "SET_PRICE_RANGE":
      return {
        ...state,
        priceRange: payload,
      };
    case "CLEAR_FILTERS":
      return {
        ...state,
        inStockOnly: false,
        bestSellerOnly: false,
        sortBy: null,
        ratings: null,
      };
    default:
      return state;
  }
}
