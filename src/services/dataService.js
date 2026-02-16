function getSessionData() {
  const token = JSON.parse(sessionStorage.getItem("token"));
  const cbid = JSON.parse(sessionStorage.getItem("cbid"));
  return { token, cbid };
}

export async function getUser() {
  const {token, cbid} = getSessionData();
  const requestOptions = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await fetch(`${process.env.REACT_APP_HOST}/600/users/${cbid}`, requestOptions);
  if (!response.ok) {
    const error = new Error(response.statusText || "Ufer Fetch Failed");
    error.status = response.status;
    throw error;
    
  }
  const data = await response.json();
  return data;
}

export async function getUserOrders() {
  const {token, cbid} = getSessionData();
  const response = await fetch(`${process.env.REACT_APP_HOST}/660/orders?user.id=${cbid}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    const error = new Error(response.statusText || "User orders Failed");
    error.status = response.status;
    throw error;
    
  }
  return response.json();
}

export async function createOrder(cartList, total, user) {
  const {token} = getSessionData();
  const order = {
    cartList: cartList,
    amount_paid: total,
    quantity: cartList.length,
    user: {
      name: user.name,
      email: user.email,
      id: user.id,
    },
  };
  const response = await fetch(`${process.env.REACT_APP_HOST}/660/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(order),
  });
  if (!response.ok) {
    const error = new Error(response.statusText || "Create order Failed");
    error.status = response.status;
    throw error;    
  }
  return response.json();
}
