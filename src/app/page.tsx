import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Specialties from "@/components/sections/Specialties";
import Approach from "@/components/sections/Approach";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import Location from "@/components/sections/Location";
import { mockData } from "@/data/mock";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero professional={mockData.professional} />
        <About professional={mockData.professional} />
        <Specialties specialties={mockData.specialties} />
        <Approach professional={mockData.professional} />
        <Services services={mockData.services} />
        <Testimonials testimonials={mockData.testimonials} />
        <FAQ faqs={mockData.faqs} />
        <Contact contact={mockData.contact} />
        <Location contact={mockData.contact} />
      </main>
      <Footer contact={mockData.contact} />
    </>
  );
}