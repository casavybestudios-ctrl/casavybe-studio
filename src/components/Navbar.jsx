import { useEffect, useState } from "react";
import logo from "../assets/logo.png";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";



export default function Navbar() {

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();

  useEffect(() => {

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  return (

    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b border-white/5

      ${
        scrolled
          ? "bg-black/70 backdrop-blur-xl shadow-[0_0_30px_rgba(200,169,107,0.08)]"
          : "bg-black/20 backdrop-blur-md"
      }
      `}
    >

      <div className="max-w-[1600px] mx-auto px-8 md:px-16 py-5 flex items-center justify-between">

        {/* LOGO */}
        <div className="flex items-center">

          <img
            src={logo}
            alt="CasaVybe Logo"
             className="h-16 md:h-24 w-auto object-contain"
          />

        </div>

        {/* MENU */}
        <ul className="hidden md:flex items-center gap-12 uppercase text-[12px] tracking-[2px]">

  <Link to="/">
    <li
      className={`cursor-pointer transition duration-300 ${
        location.pathname === "/"
          ? "text-[#C8A96B]"
          : "text-white/80 hover:text-[#C8A96B]"
      }`}
    >
      Home
    </li>
  </Link>

  <Link to="/about">
    <li
      className={`cursor-pointer transition duration-300 ${
        location.pathname === "/about"
          ? "text-[#C8A96B]"
          : "text-white/80 hover:text-[#C8A96B]"
      }`}
    >
      About
    </li>
  </Link>

  <Link to="/services">
  <li
    className={`cursor-pointer transition duration-300 ${
      location.pathname === "/services"
        ? "text-[#C8A96B]"
        : "text-white/80 hover:text-[#C8A96B]"
    }`}
  >
    Services
  </li>
</Link>

 <Link
  to="/projects"
  className={`transition duration-300 cursor-pointer ${
    location.pathname === "/projects"
      ? "text-[#C8A96B]"
      : "hover:text-[#C8A96B]"
  }`}
>
  Projects
</Link>

  <Link
  to="/contact"
  className={`transition duration-300 cursor-pointer ${
    location.pathname === "/contact"
      ? "text-[#C8A96B]"
      : "hover:text-[#C8A96B]"
  }`}
>
  Contact
</Link>

</ul>

{/* MOBILE MENU BUTTON */}
<button
  onClick={() => setIsOpen(!isOpen)}
  className="md:hidden text-white"
>
  {isOpen ? (
    <X size={28} className="text-[#C8A96B]" />
  ) : (
    <Menu size={28} />
  )}
</button>
      </div>

      {/* MOBILE MENU */}
{isOpen && (
  <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-[#C8A96B]/20">

    <div className="flex flex-col items-center py-8 gap-8 uppercase tracking-[3px] text-sm">

      <Link
        to="/"
        onClick={() => setIsOpen(false)}
        className={location.pathname === "/" ? "text-[#C8A96B]" : "text-white"}
      >
        Home
      </Link>

      <Link
        to="/about"
        onClick={() => setIsOpen(false)}
        className={location.pathname === "/about" ? "text-[#C8A96B]" : "text-white"}
      >
        About
      </Link>

      <Link
        to="/services"
        onClick={() => setIsOpen(false)}
        className={location.pathname === "/services" ? "text-[#C8A96B]" : "text-white"}
      >
        Services
      </Link>

      <Link
        to="/projects"
        onClick={() => setIsOpen(false)}
        className={location.pathname === "/projects" ? "text-[#C8A96B]" : "text-white"}
      >
        Projects
      </Link>

      <Link
        to="/contact"
        onClick={() => setIsOpen(false)}
        className={location.pathname === "/contact" ? "text-[#C8A96B]" : "text-white"}
      >
        Contact
      </Link>

    </div>
  </div>
)}

    </nav>
  );
}