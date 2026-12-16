import Articles from "./components/articles/Articles";
import Collections from "./components/collections/Collections";
import Products from "./components/products/Products";
import SaleBanner from "./components/saleBanner/SaleBanner";
import ShopNow from "./components/shopnow/ShopNow"
import Values from "./components/values/Values"
import Welcome from "./components/welcome/Welcome";

export default function Home() {
  return (
    <>
        <ShopNow />
        <Welcome />
        <Values />
        <Products />
        <Collections />
        <SaleBanner />
        <Articles />
    </>
  );
}
