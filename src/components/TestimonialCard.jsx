import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Prateek Mehta",
    text: "What an amazing adventure! From the booking process to the fantastic tour guides, Aayog TRAVELS provided an experience like no other.",
  },
  {
    name: "Sana Sheikh",
    text: "Booking a group tour with Aayog TRAVELS was a fantastic decision! Everything was organized to perfection.",
  },
  {
    name: "Rahul Srivastava",
    text: "I had the most incredible experience booking my family vacation through Aayog TRAVELS.",
  },
  {
    name: "Aman Verma",
    text: "Professional service, friendly staff and very smooth experience. Highly recommended!",
  },
  {
    name: "Neha Sharma",
    text: "Amazing support and well planned trip. Will definitely book again.",
  },
];

const Testimonials = () => {
  const [active, setActive] = useState(1);
  const total = testimonials.length;

  const prev = () => {
    setActive((prev) => (prev - 1 + total) % total);
  };

  const next = () => {
    setActive((prev) => (prev + 1) % total);
  };

  // visible indexes
  const getIndex = (offset) => (active + offset + total) % total;

  const visibleCards = [
    testimonials[getIndex(-1)],
    testimonials[getIndex(0)],
    testimonials[getIndex(1)],
  ];

  return (
    <section className="pb-20 pt-6 bg-white relative overflow-hidden">
      {/* Heading */}
      <div className="text-center mb-14">
        <p className="text-blue-800 font-semibold tracking-widest mb-2">
          —— TESTIMONIAL ——
        </p>
        <h2 className="text-4xl font-bold">Our Clients Say!!!</h2>
      </div>

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-8 top-1/2 -translate-y-1/2 z-10 border border-blue-800 rounded-full p-3 hover:bg-blue-800 hover:text-white transition"
      >
        <ChevronLeft />
      </button>

      <button
        onClick={next}
        className="absolute right-8 top-1/2 -translate-y-1/2 z-10 border border-blue-800 rounded-full p-3 hover:bg-blue-800 hover:text-white transition"
      >
        <ChevronRight />
      </button>

      {/* Cards */}
      <div className="flex justify-center items-center gap-8">
        {visibleCards.map((item, i) => {
          const isCenter = i === 1;

          return (
            <div
              key={i}
              className={`w-[320px] rounded-xl p-8 text-center transition-all duration-500
                ${
                  isCenter
                    ? "bg-blue-900 text-white scale-110 shadow-xl"
                    : "bg-gray-100 text-gray-600 scale-95"
                }`}
            >
              <p className="italic mb-6 leading-relaxed">
                "{item.text}"
              </p>

              <h4
                className={`font-bold ${
                  isCenter
                    ? "bg-white text-black inline-block px-4 py-1 rounded-full"
                    : ""
                }`}
              >
                {item.name}
              </h4>
            </div>
          );
        })}
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-3 mt-10">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`h-3 rounded-full transition-all ${
              active === i ? "w-10 bg-blue-900" : "w-3 bg-gray-300"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
