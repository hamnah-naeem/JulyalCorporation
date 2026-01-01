import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import logoIcon from "../assets/logo-new.png";

export default function Header() {
  const location = useLocation();
  const [active, setActive] = useState("home");
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const currentPath = location.pathname.replace("/", "") || "home";
    setActive(currentPath);

    // Add scroll event listener to change header style on scroll
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location]);

  const navItems = [
    { id: "home", label: "HOME", path: "/" },
    { id: "about", label: "ABOUT US", path: "/about" },
    { id: "services", label: "SERVICES", path: "/services" },
    { id: "clients", label: "CLIENTS", path: "/clients" },
    { id: "contact", label: "CONTACT US", path: "/contact" },
  ];

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-lg py-2 sm:py-2"
          : "bg-white shadow-md py-3 sm:py-4"
      }`}
    >
      <div className="w-full flex items-center justify-between">
        <div className="flex items-center flex-shrink-0 pl-2 sm:pl-8 lg:pl-12">
          <Link to="/" className="flex items-center gap-3">
            <img
              src={logoIcon}
              alt="Logo Icon"
              className={`w-auto object-contain transition-all duration-300 ${
                scrolled ? "h-12 sm:h-14 md:h-16" : "h-14 sm:h-16 md:h-20"
              }`}
              width="200"
              height="80"
            />
            <div className="flex flex-col text-left">
              <span
                className={`font-bold text-blue-900 uppercase tracking-tight transition-all duration-300 leading-tight ${
                  scrolled
                    ? "text-lg sm:text-xl md:text-2xl"
                    : "text-xl sm:text-2xl md:text-3xl"
                }`}
                style={{ letterSpacing: "0.5px" }}
              >
                JULYAL CORPORATION
              </span>
              <span
                className="text-blue-900 uppercase tracking-wide transition-all duration-300 leading-tight text-xs"
                style={{ letterSpacing: "0.3px" }}
              >
                OVERSEAS EMPLOYMENT
                <br className="md:hidden" />
                <span className="hidden md:inline"> </span>
                PROMOTERS - MANPOWER
              </span>
            </div>
          </Link>
        </div>

        <nav className="hidden md:flex space-x-1 pr-6 sm:pr-8 lg:pr-12">
          {navItems.map((item) => (
            <Link
              key={item.id}
              to={item.path}
              className={`relative px-4 py-2 transition-all duration-300 group font-sans ${
                active === item.id
                  ? "text-blue-900 font-semibold"
                  : "text-gray-700 hover:text-blue-900 font-medium"
              }`}
              style={{ letterSpacing: "0.5px" }}
            >
              {item.label}
              <span
                className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-blue-600 transition-all duration-300 ${
                  active === item.id ? "w-3/4" : ""
                }`}
              ></span>
            </Link>
          ))}
        </nav>

        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className={`md:hidden text-3xl p-2 rounded-full transition-colors mr-4 sm:mr-8 lg:mr-12 font-extrabold ${
            isOpen ? "bg-blue-100 text-blue-900" : "text-blue-900"
          }`}
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu with backdrop and smooth animation */}
      <div
        className={`md:hidden fixed inset-0 z-40 transition-all duration-300 ease-in-out ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div
          className="absolute inset-0 bg-black bg-opacity-50"
          onClick={() => setIsOpen(false)}
        ></div>
        <div
          className={`absolute top-0 right-0 h-full w-4/5 max-w-sm bg-white shadow-xl transform transition-transform duration-300 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col h-full">
            <div className="p-4 border-b flex justify-between items-center">
              <Link
                to="/"
                className="flex items-center gap-2"
                onClick={() => setIsOpen(false)}
              >
                <img
                  src={logoIcon}
                  alt="Logo Icon"
                  className="h-12 w-auto"
                  width="200"
                  height="80"
                />
                <div className="flex flex-col text-left">
                  <span
                    className="font-bold text-blue-900 uppercase text-base sm:text-lg tracking-tight leading-tight"
                    style={{ letterSpacing: "0.5px" }}
                  >
                    JULYAL CORPORATION
                  </span>
                  <span
                    className="text-blue-900 uppercase text-xs tracking-wide leading-tight"
                    style={{ letterSpacing: "0.3px" }}
                  >
                    OVERSEAS EMPLOYMENT PROMOTERS - MANPOWER
                  </span>
                </div>
              </Link>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
                className="p-2 text-gray-500 hover:text-blue-600"
              >
                ✕
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto py-4">
              {navItems.map((item) => (
                <Link
                  key={item.id}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-6 py-3 text-lg transition-colors font-sans ${
                    active === item.id
                      ? "bg-blue-50 text-blue-600 border-r-4 border-blue-600 font-semibold"
                      : "hover:bg-gray-50 text-gray-700 font-medium"
                  }`}
                  style={{ letterSpacing: "0.5px" }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* Font styles */}
      <style>
        {`
          .font-sans {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          }
        `}
      </style>
    </header>
  );
}
