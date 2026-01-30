import { ArrowUp, ArrowUpRight } from "lucide-react";
import service1 from "../assets/h1.png";
import service2 from "../assets/h2.png";
import service3 from "../assets/h1.png";
import service4 from "../assets/h2.png";

const Services = () => {
  const services = [
    {
      title: "Personal & Business Loans",
      desc: "Quick and hassle-free personal and business loans tailored to your financial needs.",
      img: service1,
      bg: "bg-blue-50",
    },
    {
      title: "Savings & Investment Plans",
      desc: "Secure your future with smart savings accounts and high-return investment options.",
      img: service2,
      bg: "bg-yellow-50",
    },
    {
      title: "Digital Banking Services",
      desc: "Experience seamless digital banking with secure transactions and 24/7 access.",
      img: service3,
      bg: "bg-green-50",
    },
    {
      title: "Insurance & Financial Protection",
      desc: "Protect what matters most with reliable insurance and financial protection plans.",
      img: service4,
      bg: "bg-pink-50",
    },
  ];

  return (
    <section className="py-20 bg-white relative">
      {/* Heading */}
      <div className="text-center mb-14">
        <p className="text-blue-800 font-semibold tracking-widest mb-2">
          —— Our Services ——
        </p>
        <h2 className="text-4xl font-bold">
          Empowering Financial Growth with{" "}
          <span className="text-primary">Aayog Finance</span>
        </h2>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6">
        {services.map((service, index) => (
          <div
            key={index}
            className={`${service.bg} rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden group`}
          >
            {/* Image */}
            <div className="h-44 overflow-hidden">
              <img
                src={service.img}
                alt={service.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {service.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
