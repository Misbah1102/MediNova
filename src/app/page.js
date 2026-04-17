import Hero from "@/app/components/Hero";
import Header from "@/app/components/Header";
import AboutServices from "./components/About";
import WhyChooseUs from "./components/WhyChooseUs";
import Locations from "./components/Locations";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <AboutServices />
      <WhyChooseUs />
      <Locations />
      <Testimonials />
      <Footer />

    </main>
  );
}