import ServicesDetails from "./components/ServicesDetails";
import ServicesGrid from "./components/ServicesGrid";
import ServicesHero from "./components/ServicesHero";
import ServicesProcess from "./components/ServicesProcess";

export default function ServicesScreen() {
  return (
    <>
      <ServicesHero />
      <ServicesGrid />
      <ServicesProcess />
      <ServicesDetails />
    </>
  );
}
