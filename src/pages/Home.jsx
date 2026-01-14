import HeroSlider from "../components/HeroSlider";
import Services from "./Services";
import Testimonials from "../components/TestimonialCard";

const Home = () => {
  return (
    <>
    <section id="home" className="pt-18">
      <HeroSlider />
    </section>
    <section id="services" className="pt-10">
      <Services />
    </section>
      <Testimonials />
    </>
  );
};

export default Home;
