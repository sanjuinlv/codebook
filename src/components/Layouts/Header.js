import { useState, useEffect } from "react";
import Logo from "../../assets/logo.png";
import { Link } from "react-router-dom";
import { Search } from "../Sections/Search";
import { DropdownLoggedOut, DropdownLoggedIn } from "../index";
import { useCart } from "../../context";

export function Header() {
  const { cartList } = useCart();
  const [darkMode, setDarkMode] = useState(JSON.parse(localStorage.getItem("darkMode")) || false);
  const [showSearchSection, setShowSearchSection] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const token = JSON.parse(sessionStorage.getItem("token"));

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <header>
      <nav className="bg-white border-gray-200 dark:bg-gray-900">
        <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl p-4">
          <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse">
            <img src={Logo} className="h-8" alt="Codebook Logo" />
            <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">Codebook</span>
          </Link>
          <div className="flex items-center space-x-6 rtl:space-x-reverse">
            {/* background mode */}
            <span
              className="cursor-pointer text-xl text-gray-700 dark:text-white mr-5 bi bi-gear-wide-connected"
              onClick={() => setDarkMode(!darkMode)}
            ></span>
            {/* search */}
            <span
              className="cursor-pointer text-xl text-gray-700 dark:text-white mr-5 bi bi-search"
              onClick={() => setShowSearchSection(!showSearchSection)}
            ></span>
            {/* cart & count */}
            <Link to="/cart" className="text-gray-700 dark:text-white mr-5">
              <span className="text-2xl bi bi-cart-fill relative">
                <span className="text-white text-sm absolute -top-1 left-2.5 bg-rose-500 px-1 rounded-full ">{cartList.length}</span>
              </span>
            </Link>
            {/* profile */}
            <span
              className="bi bi-person-circle cursor-pointer text-2xl text-gray-700 dark:text-white"
              onClick={() => setDropdown(!dropdown)}
            ></span>
            {dropdown &&
              (token ? (
                <DropdownLoggedIn setDropdown={setDropdown} />
              ) : (
                <DropdownLoggedOut setDropdown={setDropdown} />
              ))}
          </div>
        </div>
      </nav>
      {showSearchSection && <Search setShowSearchSection={setShowSearchSection} />}
    </header>
  );
}
