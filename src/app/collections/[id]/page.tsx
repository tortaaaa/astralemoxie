import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import CollectionProductScreen from "@/presentation/collections/CollectionProductScreen";
import {
  getAllProductIds,
  getProductById,
} from "@/presentation/collections/components/collectionsData";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return getAllProductIds().map((id) => ({ id }));
}

export default function CollectionProductPage({
  params,
}: {
  params: { id: string };
}) {
  const product = getProductById(params.id);

  if (!product) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main>
        <CollectionProductScreen product={product} />
      </main>
      <Footer />
    </>
  );
}
