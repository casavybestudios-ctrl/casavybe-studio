import { useEffect, useState } from "react";
import logo from "../assets/logo.png";

export default function Navbar() {

  const [scrolled, setScrolled] = useState(false);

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
            className="h-26 w-auto object-contain"
          />

        </div>

        {/* MENU */}
        <ul className="hidden md:flex items-center gap-12 uppercase text-[12px] tracking-[2px] text-white/80">

          <li className="hover:text-[#C8A96B] transition duration-300 cursor-pointer">
            Home
          </li>

          <li className="hover:text-[#C8A96B] transition duration-300 cursor-pointer">
            About
          </li>

          <li className="hover:text-[#C8A96B] transition duration-300 cursor-pointer">
            Services
          </li>

          <li className="hover:text-[#C8A96B] transition duration-300 cursor-pointer">
            Projects
          </li>

          <li className="hover:text-[#C8A96B] transition duration-300 cursor-pointer">
            Contact
          </li>

        </ul>

      </div>

    </nav>
  );
}