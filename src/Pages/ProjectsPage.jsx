import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import heroImage from "../assets/projects-hero.png";

import portfolio1 from "../assets/portfolio1.png";
import portfolio2 from "../assets/portfolio2.png";
import portfolio3 from "../assets/portfolio3.png";
import portfolio4 from "../assets/portfolio4.png";
import portfolio5 from "../assets/portfolio5.png";

const projects = [
  {
    image: portfolio1,
    title: "Modular Kitchen",
    location: "Rajesh Residence",
    description:
      "A modern luxury residence crafted with warm textures and timeless detailing.",
  },
  {
    image: portfolio2,
    title: "Modular Kitchen",
    location: "Swasthika Villa",
    description:
      "Elegant kitchen design with premium finishes and contemporary aesthetics.",
  },
  {
    image: portfolio3,
    title: "False Ceiling",
    location: "Shanmugam Residence",
    description:
      "Architectural ceiling design enhancing luxury and ambience.",
  },
  {
    image: portfolio4,
    title: "TV Unit",
    location: "Eshwar Residence",
    description:
      "Custom-designed entertainment space with modern finishes.",
  },
  {
    image: portfolio5,
    title: "Luxury Interior",
    location: "Premium Villa",
    description:
      "Complete interior transformation with refined elegance.",
  },
];

export default function ProjectsPage() {
  return (
    <>
      <Navbar />

      <div className="bg-black text-white overflow-hidden">

       {/* HERO SECTION */}
<section className="relative h-screen flex items-center justify-center text-center overflow-hidden">

  {/* Background Image with Slow Luxury Zoom */}
  <motion.div
    initial={{ scale: 1 }}
    animate={{ scale: [1, 1.08] }}
    transition={{
      duration: 20,
      repeat: Infinity,
      repeatType: "reverse",
      ease: "easeInOut",
    }}
    className="absolute inset-0 bg-cover bg-center"
    style={{
      backgroundImage: `url(${heroImage})`,
    }}
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/70" />

  {/* Hero Content */}
  <motion.div
    className="relative z-10 px-6 max-w-5xl"
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{
      duration: 1.2,
      ease: "easeOut",
    }}
  >
    <p className="uppercase tracking-[6px] text-[#C8A96B] mb-6">
      CasaVybe Studio
    </p>

    <h1 className="text-6xl md:text-8xl font-light leading-tight">
      Spaces That
      <br />
      <span className="italic text-[#C8A96B]">
        Define Luxury.
      </span>
    </h1>

    <p className="max-w-3xl mx-auto text-zinc-300 mt-8 text-lg leading-8">
      Explore CasaVybe Studio’s signature interior and architectural
      transformations crafted with precision and timeless elegance.
    </p>
  </motion.div>

</section>

        {/* PROJECTS */}
        <section className="py-32 px-6 md:px-20">

          <div className="flex items-center gap-5 mb-8">
            <div className="w-16 h-[1px] bg-[#C8A96B]"></div>

            <span className="uppercase tracking-[6px] text-[#C8A96B] text-sm">
              Featured Projects
            </span>

            <div className="w-16 h-[1px] bg-[#C8A96B]"></div>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-light leading-tight"
          >
            Crafted Spaces
            <br />
            <span className="italic text-[#C8A96B]">
              That Inspire.
            </span>
          </motion.h2>

          <p className="text-zinc-400 max-w-2xl mt-8 mb-20 text-lg leading-8">
            Discover CasaVybe Studio’s curated portfolio of timeless interiors,
            architectural transformations, and refined living experiences.
          </p>

          <div className="grid md:grid-cols-2 gap-16">

            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.15,
                }}
              >
                <div className="overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.5 }}
                    src={project.image}
                    alt={project.title}
                    className="w-full h-[420px] object-cover"
                  />
                </div>

                <p className="text-[#C8A96B] uppercase tracking-[3px] text-xs mt-6">
                  {project.location}
                </p>

                <h3 className="text-3xl font-light mt-2">
                  {project.title}
                </h3>

                <p className="text-zinc-400 mt-4 leading-7">
                  {project.description}
                </p>
              </motion.div>
            ))}

          </div>

        </section>

        {/* STATS */}
        <section className="py-28 px-6 md:px-20 border-t border-zinc-800">

          <div className="flex items-center gap-5 mb-8">
            <div className="w-16 h-[1px] bg-[#C8A96B]"></div>

            <span className="uppercase tracking-[6px] text-[#C8A96B] text-sm">
              Our Impact
            </span>

            <div className="w-16 h-[1px] bg-[#C8A96B]"></div>
          </div>

          <h2 className="text-5xl md:text-6xl font-light mb-16">
            Spaces Crafted,
            <br />
            <span className="italic text-[#C8A96B]">
              Trust Earned.
            </span>
          </h2>

          <div className="grid md:grid-cols-4 gap-12">

            {[
              ["150+", "Projects Delivered"],
              ["8+", "Years Experience"],
              ["98%", "Client Satisfaction"],
              ["25+", "Ongoing Projects"],
            ].map(([number, label], index) => (
              <motion.div
  key={index}
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  whileHover={{
    y: -12,
    scale: 1.05,
  }}
  viewport={{ once: true }}
  transition={{
    duration: 0.7,
    delay: index * 0.15,
  }}
  className="group cursor-pointer"
              
              >
                <h3
  className="
  text-6xl
  text-[#C8A96B]
  font-light
  transition-all
  duration-300
  group-hover:drop-shadow-[0_0_20px_rgba(200,169,107,0.9)]
  "
>
  {number}
</h3>

                <p
  className="
  uppercase
  tracking-[3px]
  mt-4
  transition-colors
  duration-300
  group-hover:text-[#C8A96B]
  "
>
                  {label}
                </p>
              </motion.div>
            ))}

          </div>

        </section>

        {/* CTA */}
        <motion.section
          className="py-32 px-6 text-center border-t border-zinc-800"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <p className="uppercase tracking-[6px] text-[#C8A96B] mb-8">
            Start Your Project
          </p>

          <h2 className="text-5xl md:text-7xl font-light">
            Let's Build Something
            <br />
            <span className="italic text-[#C8A96B]">
              Exceptional.
            </span>
          </h2>

          <p className="max-w-3xl mx-auto text-zinc-400 mt-8 text-lg leading-8">
            Whether you're designing a dream home, luxury workspace,
            or architectural masterpiece, CasaVybe Studio brings your
            vision to life with timeless elegance and precision.
          </p>

          <motion.button
            whileHover={{
  scale: 1.05,
  boxShadow: "0 0 30px rgba(200,169,107,0.5)"
}}
            whileTap={{
              scale: 0.95,
            }}
            className="mt-10 bg-[#C8A96B] text-black px-10 py-4 tracking-[4px] uppercase"
          >
            Book Consultation
          </motion.button>

        </motion.section>

      </div>

      <Footer />
    </>
  );
}