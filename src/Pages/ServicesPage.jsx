import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import { motion } from "framer-motion";

import heroImage from "../assets/services-hero.png";
import acpWork from "../assets/acp-work.png";
import aluminiumSolution from "../assets/aluminium-solution.png";
import customFurniture from "../assets/custom-furniture.png";
import facadeSolution from "../assets/facade-solution.png";
import falseCeiling from "../assets/false-ceiling.png";
import glassWorks from "../assets/glass-works.png";
import glazingSolution from "../assets/glazing-solution.png";
import modularKitchen from "../assets/modular-kitchen.png";
import turnkeyInteriors from "../assets/turnkey-interiors.png";
import upvcSolution from "../assets/upvc-solution.png";

export default function ServicesPage() {

    const services = [

  {
    number: "01",
    title: "ACP Cladding",
    image: acpWork,
    description:
      "Premium ACP cladding solutions crafted for modern architectural elegance and durability.",
  },

  {
    number: "02",
    title: "Aluminium Solutions",
    image: aluminiumSolution,
    description:
      "Elegant aluminium systems designed for luxury residential and commercial environments.",
  },

  {
    number: "03",
    title: "Custom Furniture",
    image: customFurniture,
    description:
      "Bespoke furniture pieces tailored to reflect your personality, lifestyle, and spatial vision.",
  },

  {
    number: "04",
    title: "Facade Solutions",
    image: facadeSolution,
    description:
      "Architectural facade systems blending aesthetics, lighting, and contemporary sophistication.",
  },

  {
    number: "05",
    title: "False Ceiling",
    image: falseCeiling,
    description:
      "Layered ceiling concepts with refined lighting integration and luxurious visual depth.",
  },

  {
    number: "06",
    title: "Glass Works",
    image: glassWorks,
    description:
      "Frameless glass solutions that maximize openness, elegance, and natural illumination.",
  },

  {
    number: "07",
    title: "Structural Glazing",
    image: glazingSolution,
    description:
      "Modern glazing systems crafted for sleek architectural transparency and premium finish.",
  },

  {
    number: "08",
    title: "Modular Solutions",
    image: modularKitchen,
    description:
      "Luxury modular kitchens balancing functionality, aesthetics, and intelligent storage.",
  },

  {
    number: "09",
    title: "Turnkey Interiors",
    image: turnkeyInteriors,
    description:
      "End-to-end turnkey interior execution with seamless coordination and premium craftsmanship.",
  },

  {
    number: "10",
    title: "UPVC Solutions",
    image: upvcSolution,
    description:
      "High-performance UPVC systems offering elegance, insulation, and modern durability.",
  },

];

  return (

    <>
      <Navbar />

      <div className="bg-black text-white overflow-hidden">

        {/* HERO SECTION */}
        <section className="relative h-screen flex items-center justify-center text-center px-6 overflow-hidden">

          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center scale-105"
            style={{
              backgroundImage: `url(${heroImage})`,
            }}
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/70" />

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            className="relative z-10 max-w-5xl"
          >

            {/* Small Label */}
            <div className="flex items-center justify-center gap-4 mb-8">

              <div className="w-16 h-[1px] bg-[#C8A96B]" />

              <p className="uppercase tracking-[6px] text-[#C8A96B] text-sm">
                CasaVybe Studio
              </p>

              <div className="w-16 h-[1px] bg-[#C8A96B]" />

            </div>

            {/* Heading */}
            <h1 className="text-6xl md:text-8xl font-light leading-tight mb-6">

              Designing Spaces

              <br />

              <span className="italic text-[#C8A96B]">
                That Inspire.
              </span>

            </h1>

            {/* Paragraph */}
            <p className="text-zinc-300 text-lg leading-9 max-w-3xl mx-auto">

              From luxury residential interiors to refined commercial
              environments, CasaVybe Studio transforms ideas into
              immersive spatial experiences crafted with precision,
              elegance, and timeless aesthetics.

            </p>

          </motion.div>

        </section>

        {/* SERVICES GRID */}

<section className="bg-black py-32 px-6 md:px-16">

  <div className="max-w-[1400px] mx-auto space-y-40">

    {services.map((service, index) => (

      <motion.div
        key={index}
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
       transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: true }}
        className={`grid md:grid-cols-2 gap-16 items-center ${
          index % 2 !== 0 ? "md:flex-row-reverse" : ""
        }`}
      >

        {/* IMAGE */}
        <div
         className={`overflow-hidden border border-white/10 hover:border-[#C8A96B]/40 transition duration-500 ${
            index % 2 !== 0 ? "md:order-2" : ""
          }`}
        >

          <img
            src={service.image}
            alt={service.title}
            className="w-full h-[500px] object-cover hover:scale-105 hover:brightness-110 transition duration-500"
          />

        </div>

        {/* CONTENT */}
        <div
          className={`space-y-8 ${
            index % 2 !== 0 ? "md:order-1" : ""
          }`}
        >

          <div className="flex items-center gap-6">

  <p className="text-[#C8A96B] text-5xl font-light">
    {service.number}
  </p>

  <div className="w-20 h-[1px] bg-[#C8A96B]/40" />

</div>

          <h2 className="text-5xl md:text-6xl font-light leading-tight">
            {service.title}
          </h2>

          <p className="text-zinc-400 text-lg leading-9 max-w-xl">
            {service.description}
          </p>

          <button className="uppercase tracking-[4px] text-sm border border-[#C8A96B] px-8 py-4 hover:bg-[#C8A96B] hover:text-black hover:shadow-[0_0_30px_rgba(200,169,107,0.4)] transition duration-500">

            Enquire Now

          </button>

        </div>

      </motion.div>

    ))}

  </div>

</section>

{/* WHY CHOOSE CASAVYBE */}

<section className="bg-[#050505] py-32 px-6 md:px-16">

  <div className="max-w-[1400px] mx-auto">

    {/* TOP LABEL */}
    <div className="flex items-center gap-4 mb-10">

  <div className="w-16 h-[1px] bg-[#C8A96B]" />

  <p className="uppercase tracking-[6px] text-[#C8A96B] text-sm">
    Why Choose CasaVybe
  </p>

  <div className="w-16 h-[1px] bg-[#C8A96B]" />

</div>

    {/* HEADING */}
    <h2 className="text-5xl md:text-7xl font-light leading-tight max-w-3xl mb-24">

      Crafted With
      <span className="italic text-[#C8A96B]"> Precision, </span>

      Designed With Emotion.

    </h2>

    {/* GRID */}
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

      {[
        {
          title: "Luxury Design Language",
          desc: "Elegant interiors curated with timeless aesthetics and modern sophistication.",
        },

        {
          title: "Premium Materials",
          desc: "Carefully selected materials ensuring durability, refinement, and luxury finish.",
        },

        {
          title: "End-To-End Execution",
          desc: "From concept to completion, every detail is managed with precision.",
        },

        {
          title: "Tailored Experiences",
          desc: "Every project is deeply personalized to reflect lifestyle and emotional connection.",
        },

      ].map((item, index) => (

        <motion.div
          key={index}
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="border border-white/10 hover:border-[#C8A96B]/40 p-10 hover:bg-white/[0.02] hover:-translate-y-2 transition duration-500"
        >

          {/* NUMBER */}
          <p className="text-[#C8A96B] text-4xl font-light mb-8">

            0{index + 1}

          </p>

          {/* TITLE */}
          <h3 className="text-2xl font-light mb-6 leading-snug">

            {item.title}

          </h3>

          {/* DESCRIPTION */}
          <p className="text-zinc-400 leading-8">

            {item.desc}

          </p>

        </motion.div>

      ))}

    </div>

  </div>

</section>

{/* CTA SECTION */}

<section className="relative py-40 px-6 overflow-hidden">

  {/* Background */}
  <div
    className="absolute inset-0 bg-cover bg-center scale-110"
    style={{
      backgroundImage: `url(${heroImage})`,
    }}
  />

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/75" />

  {/* Content */}
  <motion.div
    initial={{ opacity: 0, y: 80 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1.2 }}
    viewport={{ once: true }}
    className="relative z-10 max-w-5xl mx-auto text-center"
  >

    {/* Small Label */}
    <div className="flex items-center justify-center gap-4 mb-8">

      <div className="w-16 h-[1px] bg-[#C8A96B]" />

      <p className="uppercase tracking-[6px] text-[#C8A96B] text-sm">
        CasaVybe Studio
      </p>

      <div className="w-16 h-[1px] bg-[#C8A96B]" />

    </div>

    {/* Heading */}
    <h2 className="text-5xl md:text-7xl font-light leading-tight mb-10">

      Let’s Create Something

      <br />

      <span className="italic text-[#C8A96B]">
        Extraordinary.
      </span>

    </h2>

    {/* Paragraph */}
    <p className="text-zinc-300 text-lg leading-9 max-w-3xl mx-auto mb-14">

      From concept development to flawless execution,
      CasaVybe Studio transforms interiors into timeless
      environments crafted with emotion, precision,
      and architectural elegance.

    </p>

    {/* Button */}
    <button className="uppercase tracking-[5px] text-sm bg-[#C8A96B] text-black px-10 py-5 hover:scale-105 hover:shadow-[0_0_40px_rgba(200,169,107,0.45)] transition duration-500">

      Book A Consultation

    </button>

  </motion.div>

</section>

      </div>

      <Footer />
    </>
  );
}