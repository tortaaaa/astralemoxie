import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import FlowScreen from "@/presentation/flow/FlowScreen";

export default function FlowPage() {
  return (
    <>
      <Navbar />
      <main>
        <FlowScreen />
      </main>
      <Footer />
    </>
  );
}
