import { Suspense } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import FlowScreen from "@/presentation/flow/FlowScreen";

export default function FlowPage() {
  return (
    <>
      <Navbar />
      <main>
        <Suspense>
          <FlowScreen />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
