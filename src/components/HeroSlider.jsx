import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import hero1 from "../assets/image1.jpg";
import hero2 from "../assets/image2.jfif";
import hero3 from "../assets/image3.jpg";

const slides = [
  {
    image: hero1,
    title: "Packers And Movers",
    subtitle: "AAYOG TRAVELS & PACKERS AND MOVERS",
    desc: "Safe, swift, and stress-free shifting with Aayog Packers and Movers – we move your world with care",
  },
  {
    image: hero2,
    title: "Reliable Moving Services",
    subtitle: "TRUSTED PACKERS & MOVERS",
    desc: "Professional packing, safe transport, and timely delivery across India",
  },
  {
    image: hero3,
    title: "Door To Door Shifting",
    subtitle: "HOUSE | OFFICE | VEHICLE",
    desc: "We handle your belongings like our own with complete safety assurance",
  },
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () =>
    setCurrent((prev) => (prev + 1) % slides.length);

  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  // Auto slide (optional)
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url(${slide.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/60"></div>

          {/* Content */}
          <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-6">
            <h4 className="tracking-widest text-sm md:text-base mb-4 text-blue-300">
              {slide.subtitle}
            </h4>

            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {slide.title}
            </h1>

            <p className="max-w-2xl text-lg mb-8 text-gray-200">
              {slide.desc}
            </p>

            <button className="bg-primary bg-blue-500 hover:bg-blue-700 transition px-10 py-3 rounded-full text-lg shadow-lg">
              Call Now
            </button>
          </div>
        </div>
      ))}

      {/* Left Arrow */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full z-20"
      >
        <ChevronLeft size={28} />
      </button>

      {/* Right Arrow */}
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full z-20"
      >
        <ChevronRight size={28} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full ${
              i === current ? "bg-blue-500" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
