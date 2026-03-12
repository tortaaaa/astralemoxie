import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HomeScreen from "@/presentation/home/HomeScreen";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HomeScreen />
      </main>
      <Footer />
    </>
  );
}
