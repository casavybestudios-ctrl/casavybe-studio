import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "CasaVybe transformed our apartment into a luxurious and warm living space beyond our expectations.",
    name: "Raj Kumar",
    location: "RS Puram, Coimbatore",
  },
  {
    quote:
      "The entire execution process was smooth, premium, and professionally managed from start to finish.",
    name: "Aparna Nair",
    location: "Saibaba Colony, Coimbatore",
  },
  {
    quote:
      "Their attention to detail and material quality truly made our interiors feel timeless and elegant.",
    name: "Vignesh Kumar",
    location: "Peelamedu, Coimbatore",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-black text-white py-32 px-6 md:px-16">
      <div className="max-w-[1400px] mx-auto">

        {/* TOP LABEL */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="w-12 h-[1px] bg-[#C8A96B]"></div>

          <p className="text-[#C8A96B] uppercase tracking-[6px] text-xs">
            Testimonials
          </p>

          <div className="w-12 h-[1px] bg-[#C8A96B]"></div>
        </div>

        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center text-5xl md:text-7xl font-light mb-20"
        >
          Words That Matter
        </motion.h2>

        {/* TESTIMONIAL GRID */}
        <div className="grid md:grid-cols-3 gap-8">

          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{
              y: -6,
              borderColor: "#C8A96B",
              transition: { duration: 0.15 }
              }}
              className="border border-white/10 bg-white/[0.02] p-10 transition-all duration-150"
            >
              {/* QUOTE */}
              <p className="text-zinc-300 leading-8 text-[15px] mb-10">
                “{item.quote}”
              </p>

              {/* CLIENT */}
              <div>
                <h3 className="text-[#C8A96B] text-lg mb-2">
                  {item.name}
                </h3>

                <p className="text-zinc-500 text-sm tracking-[2px] uppercase">
                  {item.location}
                </p>
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}