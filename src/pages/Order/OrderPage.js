import { useTitle } from "../../hook/useTitle";
import { OrderSuccess } from "./components/OrderSuccess"
import { OrderFailed } from "./components/OrderFailed"
import { useLocation } from "react-router-dom";

export function OrderPage() {
  useTitle("Order Summary");
  const {state} = useLocation();
  return (
    <main>
      {state?.status ? <OrderSuccess order={state.order}/> : <OrderFailed />}
    </main>
  )
}
