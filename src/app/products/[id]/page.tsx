import { notFound } from "next/navigation";
import { PRODUCT_MAP, PRODUCTS } from "@/data/products";
import { ProductDetailView } from "@/components/products/product-detail-view";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ id: product.id }));

}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const product = PRODUCT_MAP[id];

  if (!product) {
    notFound();
  }

  
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <ProductDetailView product={product} relatedProducts={relatedProducts} />
  );
}
