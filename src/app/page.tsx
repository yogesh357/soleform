import { PRODUCTS } from "@/data/products";
import { ProductCatalog } from "@/components/products/product-catalog";

export default function HomePage() {
  
  return <ProductCatalog products={PRODUCTS} />;
}
