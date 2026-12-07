import AboutSection from "../../home/AboutSection";
import BrandsShowcase from "../../home/BrandsShowcase";
import ContactEnquiry from "../../home/ContactEnquiry";
import DistributionReach from "../../home/DistributionReach";
import FeaturedProducts from "../../home/FeaturedProducts";
import HeroSection from "../../home/HeroSection";
import ProductCategories from "../../home/ProductCategories";
import Testimonials from "../../home/Testimonials";
import WhyChooseUs from "../../home/WhyChooseUs";
import Gallery from "../gallery/Gallery";




function Home() {
  return (
    <>
   
      <main>
        <HeroSection />
             <BrandsShowcase/>
        <AboutSection/>
        <ProductCategories/>
        {/* <FeaturedProducts/> */}
      
        <WhyChooseUs/>
        <DistributionReach/>
        <Gallery/>
        <Testimonials/>
        <ContactEnquiry/>
        {/* Next homepage sections */}
      </main>
    </>
  );
}

export default Home;