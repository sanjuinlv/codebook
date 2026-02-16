import { useCart } from "../../context";
import { useTitle } from "../../hook/useTitle";
import { EmptyCart, CartList } from "./components/index";

export function CartPage() {
  const { cartList } = useCart();
  useTitle(`Cart (${cartList.length})`);
  console.log(`cartList: ${JSON.stringify(cartList)}`);
  return (
    <main>
        {cartList.length === 0 ? <EmptyCart/> : <CartList/>}
    </main>
  )
}
