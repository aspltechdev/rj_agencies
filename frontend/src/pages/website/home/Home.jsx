import AboutSection from "../../home/AboutSection";
import BrandsShowcase from "../../home/BrandsShowcase";
import ContactEnquiry from "../../home/ContactEnquiry";
import FeaturedProducts from "../../home/FeaturedProducts";
import HeroSection from "../../home/HeroSection";
import ProductCategories from "../../home/ProductCategories";
import Testimonials from "../../home/Testimonials";
import WhyChooseUs from "../../home/WhyChooseUs";




function Home() {
  return (
    <>
   
      <main>
        <HeroSection />
        <AboutSection/>
        <ProductCategories/>
        <FeaturedProducts/>
        <BrandsShowcase/>
        <WhyChooseUs/>
        <Testimonials/>
        <ContactEnquiry/>
        {/* Next homepage sections */}
      </main>
    </>
  );
}

export default Home;