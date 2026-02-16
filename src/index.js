import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { BrowserRouter as Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { FilterProvider } from "./context";
import { CartProvider } from "./context";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Route>
      <CartProvider>
        <FilterProvider>
          <ToastContainer position={"bottom-right"} />
          <App />
        </FilterProvider>
      </CartProvider>
    </Route>
  </React.StrictMode>,
);
