import { motion } from "motion/react";
import { FaArrowRight } from "react-icons/fa";
import heroImage from "../assets/hero.png";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section
      className="relative min-h-[120vh] pt-28 flex items-center justify-center text-center overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.90), rgba(0,0,0,0.97)), url(${heroImage})`
      }}
    >

      {/* GOLD GLOW */}
      <div className="absolute w-[600px] h-[600px] bg-[#C8A96B]/10 blur-3xl rounded-full"></div>

      {/* CONTENT */}
      <div className="relative z-10 px-6 pt-24">

        <div className="flex items-center justify-center gap-4 mb-6">

  <div className="w-16 h-[1px] bg-[#C8A96B]/50"></div>

  <motion.p
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 1 }}
    className="uppercase tracking-[0.35em] text-[11px] md:text-xs text-[#C8A96B]"
  >
    Interior Design & Contracting
  </motion.p>

  <div className="w-16 h-[1px] bg-[#C8A96B]/50"></div>

</div>

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
         className="serif mt-6 text-6xl md:text-[110px] leading-[1] font-light max-w-5xl mx-auto"
        >
          Where Space
          <br />

          <span className="italic text-[#C8A96B]">
            Becomes Emotion
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="max-w-2xl mx-auto mt-8 text-zinc-300 leading-8"
        >
          Crafted interiors that blend luxury, functionality,
          and timeless elegance into every space.
        </motion.p>

        {/* BUTTONS */}
        <div className="mt-10 flex flex-col md:flex-row items-center justify-center gap-5">

          <Link to="/projects">
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.98 }}
    className="bg-[#C8A96B] text-black px-8 py-4 uppercase tracking-widest text-sm flex items-center gap-3"
  >
    Explore Our Work
    <FaArrowRight />
  </motion.button>
</Link>

          <a
  href="https://wa.me/919944708775"
  target="_blank"
  rel="noopener noreferrer"
>
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.98 }}
    className="border border-white/20 px-8 py-4 uppercase tracking-widest text-sm hover:border-[#C8A96B] transition"
  >
    Book a Consultation
  </motion.button>
</a>
        </div>

      </div>

    </section>
  );
}