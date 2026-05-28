import { motion } from "framer-motion";
import {
  FaAward,
  FaProjectDiagram,
  FaSmile,
} from "react-icons/fa";

import aboutImage from "../assets/AboutImage.jpg";

export default function About() {
  return (
    <section className="bg-black text-white py-32 px-6 md:px-16 overflow-hidden">

      <div className="max-w-[1600px] mx-auto">

        {/* TOP SECTION */}
        <div className="grid md:grid-cols-2 gap-24 items-center">

          {/* IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="overflow-hidden"
          >
            <img
              src={aboutImage}
              alt="Luxury Interior"
              className="w-full h-[780px] object-cover transition-transform duration-700 hover:scale-105"
            />
          </motion.div>

          {/* CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >

            {/* SMALL TITLE */}
            <div className="flex items-center gap-4 mb-10">

              <div className="w-12 h-[1px] bg-[#C8A96B]/40"></div>

              <p className="uppercase tracking-[5px] text-[11px] text-[#C8A96B] whitespace-nowrap">
                The CasaVybe Story
              </p>

              <div className="w-12 h-[1px] bg-[#C8A96B]/40"></div>

            </div>

            {/* MAIN HEADING */}
            <h2 className="text-6xl md:text-7xl leading-[1] font-light font-serif">

              Designing Spaces

              <br />

              <span className="italic text-[#C8A96B] leading-none">
                That Speak
              </span>

            </h2>

            {/* PARAGRAPH */}
            <p className="mt-10 text-zinc-400 leading-10 text-lg max-w-[700px]">

              At CasaVybe Studio, we believe a home should feel more
              than just beautiful — it should reflect emotion,
              comfort, and timeless elegance.

              <br />
              
              Every detail, texture, and material is carefully chosen
              to create interiors that feel luxurious, warm, and deeply
              personal.

              <br />
              
              We don’t just design spaces — we craft experiences that
              truly feel like home.

            </p>

          </motion.div>

        </div>

        {/* STATS SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-24 mt-32 text-center max-w-[1200px] mx-auto"
        >

          {/* YEARS */}
          <div className="flex flex-col items-center">

            <FaAward className="text-[#C8A96B] text-4xl mb-7" />

            <h3 className="text-7xl font-semibold text-[#C8A96B]">
              22+
            </h3>

            <p className="mt-6 text-sm uppercase tracking-[6px] text-zinc-500 leading-8">
              Years Experience
            </p>

          </div>

          {/* PROJECTS */}
          <div className="flex flex-col items-center">

            <FaProjectDiagram className="text-[#C8A96B] text-4xl mb-7" />

            <h3 className="text-7xl font-semibold text-[#C8A96B]">
              150+
            </h3>

            <p className="mt-6 text-sm uppercase tracking-[6px] text-zinc-500 leading-8">
              Projects Completed
            </p>

          </div>

          {/* CLIENTS */}
          <div className="flex flex-col items-center">

            <FaSmile className="text-[#C8A96B] text-4xl mb-7" />

            <h3 className="text-7xl font-semibold text-[#C8A96B]">
              100%
            </h3>

            <p className="mt-6 text-sm uppercase tracking-[6px] text-zinc-500 leading-8">
              Client Satisfaction
            </p>

          </div>

        </motion.div>

      </div>

    </section>
  );
}