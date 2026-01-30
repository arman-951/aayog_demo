import { useState, useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const dropdownRef = useRef(null);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  // 🔹 Detect active section on scroll
  useEffect(() => {
    const sections = ["home", "services"];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // 🔹 Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const navClass = (id) =>
    activeSection === id
      ? "text-blue-400 border-b-2 border-blue-400"
      : "hover:text-blue-300";

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-black/50 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo */}
        <h1
          onClick={() => scrollToSection("home")}
          className="text-xl font-bold tracking-wide cursor-pointer"
        >
          AAYOG
        </h1>

        <ul className="flex gap-10 items-center font-medium">

          <li>
            <button
              onClick={() => scrollToSection("home")}
              className={`${navClass("home")} transition cursor-pointer`}
            >
              Home
            </button>
          </li>

          <li>
            <button
              onClick={() => scrollToSection("services")}
              className={`${navClass("services")} transition cursor-pointer`}
            >
              Services
            </button>
          </li>

          {/* Login Dropdown */}
          <li className="relative" ref={dropdownRef}>
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-2 bg-blue-600 px-5 py-2 rounded-full hover:bg-blue-700 transition cursor-pointer"
            >
              Login
              <ChevronDown
                size={18}
                className={`${open ? "rotate-180" : ""} transition`}
              />
            </button>

            {open && (
              <div className="absolute right-0 mt-3 w-44 bg-white text-black rounded-xl shadow-lg overflow-hidden">
                <Link
                  to="https://aayogfin.com"
                  className="block px-4 py-3 hover:bg-gray-100 cursor-pointer"
                  onClick={() => setOpen(false)}
                >
                  Micro Finance
                </Link>
                <Link
                  to="https://aayogfin.com"
                  className="block px-4 py-3 hover:bg-gray-100 cursor-pointer"
                  onClick={() => setOpen(false)}
                >
                  Banking
                </Link>
                <Link
                  to="https://aayogfin.com"
                  className="block px-4 py-3 hover:bg-gray-100 cursor-pointer"
                  onClick={() => setOpen(false)}
                >
                  Corporate Society
                </Link>
              </div>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
