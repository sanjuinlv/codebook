export async function getProductList(query) {
  const response = await fetch(`${process.env.REACT_APP_HOST}/444/products?name_like=${query ? query : ""}`);
  if (!response.ok) {
    const error = new Error(response.statusText || "Loading Products Failed");
    error.status = response.status;
    throw error;
  }
  return response.json();
}
export async function getProduct(id) {
  const response = await fetch(`${process.env.REACT_APP_HOST}/444/products/${id}`);
  if (!response.ok) {
    const error = new Error(response.statusText || "Loading Product Failed");
    error.status = response.status;
    throw error;
  }
  return response.json();
}

export async function getFeaturedProduct() {
  const response = await fetch(`${process.env.REACT_APP_HOST}/444/featured_products`);
  if (!response.ok) {
    const error = new Error(response.statusText || "Loading Featured Product Failed");
    error.status = response.status;
    throw error;
  }
  return response.json();
}
