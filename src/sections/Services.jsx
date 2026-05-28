import { motion } from "framer-motion";

import {
  Sofa,
  PanelsTopLeft,
  Building2,
  Landmark,
  Layers3,
  LayoutGrid,
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: <Sofa size={26} />,
    title: "Modular Interiors",
    description:
      "Smart and elegant modular solutions designed to maximize functionality and luxury living aesthetics.",
  },

  {
    number: "02",
    icon: <PanelsTopLeft size={26} />,
    title: "Toughened Glass Partitions",
    description:
      "Premium glass partition systems creating sophisticated and modern functional spaces.",
  },

  {
    number: "03",
    icon: <Building2 size={26} />,
    title: "ACP Cladding Works",
    description:
      "High-quality ACP solutions delivering durability and sleek architectural finishing.",
  },

  {
    number: "04",
    icon: <Landmark size={26} />,
    title: "Facade Design & Installation",
    description:
      "Modern facade systems crafted to elevate exterior elegance and visual identity.",
  },

  {
    number: "05",
    icon: <Layers3 size={26} />,
    title: "Structural Glazing",
    description:
      "Contemporary glazing systems offering seamless aesthetics and superior durability.",
  },

  {
    number: "06",
    icon: <LayoutGrid size={26} />,
    title: "Ceiling Solutions",
    description:
      "Custom ceiling systems designed to enhance ambience and interior sophistication.",
  },
];

export default function Services() {
  return (
    <section className="bg-[#0a0a0a] text-white py-32 px-6 md:px-16">

      <div className="max-w-[1400px] mx-auto">

        {/* TOP LABEL */}
        <div className="flex items-center justify-center gap-4 mb-6">

          <div className="w-14 h-[1px] bg-[#C8A96B]"></div>

          <p className="text-[#C8A96B] uppercase tracking-[6px] text-xs">
            What We Do
          </p>

          <div className="w-14 h-[1px] bg-[#C8A96B]"></div>

        </div>

        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center text-5xl md:text-7xl font-light mb-24"
        >
          Our Services
        </motion.h2>

        {/* SERVICES GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{
  y: -6,
  borderColor: "#C8A96B",
  transition: { duration: 0.15 }
}}
              className="relative border border-white/10 p-10 min-h-[300px] transition-all duration-150 bg-black"
            >

              {/* NUMBER */}
              <h1 className="absolute top-6 right-6 text-5xl text-white/5 font-light">
                {service.number}
              </h1>

              {/* ICON */}
              <div className="text-[#C8A96B] mb-10">
                {service.icon}
              </div>

              {/* TITLE */}
              <h3 className="text-2xl font-light mb-6">
                {service.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-zinc-400 leading-8 text-[15px]">
                {service.description}
              </p>

            </motion.div>

          ))}

        </div>

        {/* BUTTON */}
        <div className="flex justify-center mt-20">

          <a
            href="/services"
            className="border border-[#C8A96B] text-[#C8A96B] px-10 py-4 tracking-[3px] uppercase text-sm hover:bg-[#C8A96B] hover:text-black transition-all duration-500"
          >
            Explore All Services
          </a>

        </div>

      </div>

    </section>
  );
}