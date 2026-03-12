import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import CollectionsScreen from "@/presentation/collections/CollectionsScreen";

export default function CollectionsPage() {
  return (
    <>
      <Navbar />
      <main>
        <CollectionsScreen />
      </main>
      <Footer />
    </>
  );
}
