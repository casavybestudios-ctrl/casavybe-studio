import { motion } from "framer-motion";

import heroImage from "../assets/hero.png";

export default function CTA() {
  return (
    <section
      className="relative py-40 px-6 md:px-16 bg-cover bg-center"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >
      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/80"></div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-[1100px] mx-auto text-center">

        {/* TOP LABEL */}
        <div className="flex items-center justify-center gap-4 mb-8">

          <div className="w-14 h-[1px] bg-[#C8A96B]"></div>

          <p className="text-[#C8A96B] uppercase tracking-[6px] text-xs">
            Let’s Create
          </p>

          <div className="w-14 h-[1px] bg-[#C8A96B]"></div>

        </div>

        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-light leading-tight mb-8"
        >
          Ready To Transform
          <br />

          <span className="italic text-[#C8A96B]">
            Your Space?
          </span>
        </motion.h2>

        {/* DESCRIPTION */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-zinc-300 text-lg leading-9 mb-14"
        >
          Let CasaVybe Studio craft interiors that reflect luxury,
          functionality, and timeless elegance.
        </motion.p>

        {/* BUTTON */}
        <motion.a
          href="#contact"
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.95,
          }}
          className="inline-block border border-[#C8A96B] bg-[#C8A96B] text-black px-12 py-5 uppercase tracking-[4px] text-sm hover:bg-transparent hover:text-[#C8A96B] transition-all duration-300"
        >
          Book A Consultation
        </motion.a>

      </div>
    </section>
  );
}