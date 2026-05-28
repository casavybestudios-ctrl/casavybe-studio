import { motion } from "framer-motion";

import portfolio1 from "../assets/portfolio1.png";
import portfolio2 from "../assets/portfolio2.png";
import portfolio3 from "../assets/portfolio3.png";
import portfolio4 from "../assets/portfolio4.png";
import portfolio5 from "../assets/portfolio5.png";

export default function Portfolio() {
  return (
    <section className="bg-[#0a0a0a] text-white py-32 px-6 md:px-16">

      {/* TOP LABEL */}
      <div className="flex items-center justify-center gap-4 mb-10">

        <div className="w-16 h-[1px] bg-[#C8A96B]/60"></div>

        <p className="text-[#C8A96B] uppercase tracking-[5px] text-xs">
          Portfolio
        </p>

        <div className="w-16 h-[1px] bg-[#C8A96B]/60"></div>

      </div>

      {/* HEADING */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-light text-center mb-20"
      >
        Selected Work
      </motion.h2>

      {/* GRID */}
      <div className="max-w-[1300px] mx-auto grid md:grid-cols-2 gap-6 items-start">

        {/* LEFT COLUMN */}
        <div className="flex flex-col gap-6">

          {/* IMAGE 1 */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.5 }}
            className="group relative overflow-hidden rounded-sm cursor-pointer"
          >

            <img
              src={portfolio1}
              alt="Luxury Interior"
              className="w-full object-contain transition duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-500 flex items-end p-8">

              <div className="translate-y-10 group-hover:translate-y-0 transition duration-500">

                <h3 className="text-2xl font-light text-white mb-2">
                  Modular Kitchen
                </h3>

                <p className="text-[#C8A96B] text-sm tracking-[2px] uppercase">
                  Rajesh Residence
                </p>

                <p className="text-zinc-300 text-sm mt-2">
                  Location : R.S Puram | Coimbatore
                </p>

              </div>

            </div>

          </motion.div>

          {/* IMAGE 4 */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.5 }}
            className="group relative overflow-hidden rounded-sm cursor-pointer"
          >

            <img
              src={portfolio4}
              alt="Bedroom Interior"
              className="w-full object-contain transition duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-500 flex items-end p-8">

              <div className="translate-y-10 group-hover:translate-y-0 transition duration-500">

                <h3 className="text-2xl font-light text-white mb-2">
                  Modular TV Unit
                </h3>

                <p className="text-[#C8A96B] text-sm tracking-[2px] uppercase">
                  Eshwar Residence
                </p>

                <p className="text-zinc-300 text-sm mt-2">
                  Location : Kuniyamuthur | Coimbatore
                </p>

              </div>

            </div>

          </motion.div>

          {/* IMAGE 5 */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.5 }}
            className="group relative overflow-hidden rounded-sm cursor-pointer"
          >

            <img
              src={portfolio5}
              alt="Dining Interior"
              className="w-full object-contain transition duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-500 flex items-end p-8">

              <div className="translate-y-10 group-hover:translate-y-0 transition duration-500">

                <h3 className="text-2xl font-light text-white mb-2">
                  Modular Shower
                </h3>

                <p className="text-[#C8A96B] text-sm tracking-[2px] uppercase">
                  Kubhera Vistas
                </p>

                <p className="text-zinc-300 text-sm mt-2">
                  Location : Saravanampatti | Coimbatore
                </p>

              </div>

            </div>

          </motion.div>

        </div>

        {/* RIGHT COLUMN */}
        <div className="flex flex-col gap-6">

          {/* IMAGE 2 */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.5 }}
            className="group relative overflow-hidden rounded-sm cursor-pointer"
          >

            <img
              src={portfolio2}
              alt="Living Room"
              className="w-full object-contain transition duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-500 flex items-end p-8">

              <div className="translate-y-10 group-hover:translate-y-0 transition duration-500">

                <h3 className="text-2xl font-light text-white mb-2">
                  Modular Kitchen
                </h3>

                <p className="text-[#C8A96B] text-sm tracking-[2px] uppercase">
                  Swashtika Villa
                </p>

                <p className="text-zinc-300 text-sm mt-2">
                  Location : Saravanampatti | Coimbatore
                </p>

              </div>

            </div>

          </motion.div>

          {/* IMAGE 3 */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.5 }}
            className="group relative overflow-hidden rounded-sm cursor-pointer"
          >

            <img
              src={portfolio3}
              alt="False Ceiling"
              className="w-full object-contain transition duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-500 flex items-end p-8">

              <div className="translate-y-10 group-hover:translate-y-0 transition duration-500">

                <h3 className="text-2xl font-light text-white mb-2">
                  False Ceiling
                </h3>

                <p className="text-[#C8A96B] text-sm tracking-[2px] uppercase">
                  Shanmugam Residence
                </p>

                <p className="text-zinc-300 text-sm mt-2">
                  Location : Vadavalli | Coimbatore
                </p>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

      {/* BUTTON */}
      <div className="flex justify-center mt-20">

        <button className="border border-[#C8A96B]/40 px-10 py-4 text-xs tracking-[4px] uppercase text-[#C8A96B] hover:bg-[#C8A96B] hover:text-black transition duration-500">

          View All Projects

        </button>

      </div>

    </section>
  );
}