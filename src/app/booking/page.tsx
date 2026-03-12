import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import BookingScreen from "@/presentation/booking/BookingScreen";

export default function BookingPage({
  searchParams,
}: {
  searchParams?: { service?: string };
}) {
  return (
    <>
      <Navbar />
      <main>
        <BookingScreen initialServiceId={searchParams?.service} />
      </main>
      <Footer />
    </>
  );
}
