import { motion } from "framer-motion";

const features = [
  {
    number: "01",
    title: "Complete Craftsmanship",
    description:
      "We handle everything — design, execution, materials, and finishing — with refined attention to detail and premium workmanship.",
  },

  {
    number: "02",
    title: "Premium Material Sourcing",
    description:
      "Every material is carefully selected to ensure durability, elegance, and timeless visual appeal for luxury interiors.",
  },

  {
    number: "03",
    title: "On-Time Delivery",
    description:
      "Our project management process ensures smooth coordination and timely completion without compromising quality.",
  },

  {
    number: "04",
    title: "Post-Project Support",
    description:
      "We believe great relationships continue beyond project completion with dedicated after-service support and care.",
  },
];

export default function Difference() {
  return (
    <section className="bg-black text-white py-32 px-6 md:px-16 overflow-hidden">
      
      <div className="max-w-[1500px] mx-auto">

        {/* TOP LABEL */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
         className="flex items-center justify-center gap-5 mb-10"
        >
          <div className="w-14 h-[1px] bg-[#C8A96B]"></div>

<p className="text-[#C8A96B] uppercase tracking-[5px] text-xs">
  Why Us
</p>

<div className="w-14 h-[1px] bg-[#C8A96B]"></div>
        </motion.div>

        {/* HEADING */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-light leading-tight mb-24 text-center"
        >
          The CasaVybe{" "}
          <span className="italic text-[#C8A96B]">
            Difference
          </span>
        </motion.h2>

        {/* DIFFERENCE LIST */}
        <div className="space-y-10">

          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              className="group border-b border-white/10 pb-10"
            >

              <div className="grid md:grid-cols-[120px_300px_1fr] gap-10 items-start">

                {/* NUMBER */}
                <div>
                  <h1 className="text-[#C8A96B] text-2xl font-light">
                    {item.number}
                  </h1>
                </div>

                {/* TITLE */}
                <div>
                  <h3 className="text-2xl md:text-3xl font-light group-hover:text-[#C8A96B] transition duration-500">
                    {item.title}
                  </h3>
                </div>

                {/* DESCRIPTION */}
                <div>
                  <p className="text-zinc-400 leading-9 text-[15px] max-w-3xl">
                    {item.description}
                  </p>
                </div>

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}