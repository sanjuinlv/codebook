import { Hero } from "./component/Hero";
import { FeaturedProduct } from "./component/FeaturedProduct";
import { Testimonials } from "./component/Testimonials";
import {Faq} from "./component/Faq";
import { useTitle } from "../../hook/useTitle";

export function HomePage() {
  useTitle("Access Latest Computer Science eBooks Collections");

  return (
    <main>
      <Hero />
      <FeaturedProduct />
      <Testimonials />
      <Faq />
    </main>
  );
}
