import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import AboutScreen from "@/presentation/about/AboutScreen";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <AboutScreen />
      </main>
      <Footer />
    </>
  );
}
