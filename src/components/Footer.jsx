import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";

import { motion } from "framer-motion";

import logo from "../assets/logo.png";

export default function Footer() {
  return (
    <footer className="bg-black text-zinc-300 border-t border-white/10 pt-24">

      <div className="max-w-[1400px] mx-auto px-6 md:px-16">

        {/* MAIN GRID */}
        <div className="grid md:grid-cols-4 gap-16 pb-20">

          {/* BRAND */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >

            <img
              src={logo}
              alt="CasaVybe Logo"
              className="w-24 mb-8"
            />

            <p className="text-zinc-500 leading-8 text-sm">
              Premium interior and architectural solutions crafted
              with timeless elegance, functionality, and refined
              luxury aesthetics.
            </p>

{/* SOCIAL ICONS */}
<div className="flex items-center gap-4 mt-10">

  <a
    href="https://instagram.com"
    target="_blank"
    className="w-10 h-10 border border-white/10 flex items-center justify-center text-zinc-400 hover:border-[#C8A96B] hover:text-[#C8A96B] transition-all duration-300"
  >
    <FaInstagram />
  </a>

  <a
    href="https://www.facebook.com/share/1QiitHhMs1/"
    target="_blank"
    className="w-10 h-10 border border-white/10 flex items-center justify-center text-zinc-400 hover:border-[#C8A96B] hover:text-[#C8A96B] transition-all duration-300"
  >
    <FaFacebookF />
  </a>

  <a
    href="https://www.linkedin.com/company/casavybe-studios"
    target="_blank"
    className="w-10 h-10 border border-white/10 flex items-center justify-center text-zinc-400 hover:border-[#C8A96B] hover:text-[#C8A96B] transition-all duration-300"
  >
    <FaLinkedinIn />
  </a>

</div>

          </motion.div>

          {/* QUICK LINKS */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
          >

            <h3 className="text-[#C8A96B] uppercase tracking-[4px] text-sm mb-8">
              Quick Links
            </h3>

            <ul className="space-y-5 text-zinc-400">

              <li>
                <a href="/" className="hover:text-[#C8A96B] transition duration-300">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-[#C8A96B] transition duration-300">
                  About
                </a>
              </li>

              <li>
                <a href="#services" className="hover:text-[#C8A96B] transition duration-300">
                  Services
                </a>
              </li>

              <li>
                <a href="#portfolio" className="hover:text-[#C8A96B] transition duration-300">
                  Portfolio
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-[#C8A96B] transition duration-300">
                  Contact
                </a>
              </li>

            </ul>

          </motion.div>

          {/* SERVICES */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >

            <h3 className="text-[#C8A96B] uppercase tracking-[4px] text-sm mb-8">
              Services
            </h3>

            <ul className="space-y-5 text-zinc-400">

              <li>Modular Interiors</li>
              <li>ACP Cladding</li>
              <li>Structural Glazing</li>
              <li>UPVC Solutions</li>
              <li>Custom Furniture</li>

            </ul>

          </motion.div>

          {/* CONTACT */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >

            <h3 className="text-[#C8A96B] uppercase tracking-[4px] text-sm mb-8">
              Contact
            </h3>

            <div className="space-y-5 text-zinc-400 leading-8">

              <p>
                📞 +91 9944 70 8775
              </p>

              <p>
                📞 +91 9600 37 8877
              </p>

              <p>
                ✉️ casavybestudio@gmail.com
              </p>

              <p>
                📍 Coimbatore, Tamil Nadu
              </p>

            </div>

          </motion.div>

        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-white/10 py-8 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-zinc-600 text-sm">
            © 2026 CasaVybe Studio. All rights reserved.
          </p>

          <p className="text-zinc-600 text-sm">
            Designed with luxury by CasaVybe Studio
          </p>

        </div>

      </div>

    </footer>
  );
}