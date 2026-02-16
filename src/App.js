import "./App.css";
import { AllRoutes } from "./pages/routes/AllRoutes";
import { Header, Footer } from "./components";
// import { FilterProvider } from "./context";
// import { CartProvider } from "./context";

function App() {
  return (
    <div className="App dark:bg-gray-800">
      <Header />
      {/* <CartProvider>
        <FilterProvider> */}
          <AllRoutes />
        {/* </FilterProvider>
      </CartProvider> */}
      <Footer />
    </div>
  );
}

export default App;
