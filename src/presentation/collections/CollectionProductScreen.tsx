import type { Product } from "./components/collectionsData";
import ProductDetailView from "./components/ProductDetailView";

export default function CollectionProductScreen({
  product,
}: {
  product: Product;
}) {
  return <ProductDetailView product={product} />;
}
