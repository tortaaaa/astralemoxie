import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ServicesScreen from "@/presentation/services/ServicesScreen";

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        <ServicesScreen />
      </main>
      <Footer />
    </>
  );
}
