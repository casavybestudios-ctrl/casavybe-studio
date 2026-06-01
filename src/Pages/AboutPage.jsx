import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import heroImage from "../assets/aboutpage-hero.png";
import philosophyImage from "../assets/aboutpage-philosophy.png";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
  <>
    <Navbar />

    <div className="bg-black text-white overflow-hidden">

      {/* HERO SECTION */}
      <section
        className="relative h-screen flex items-center justify-center text-center px-6"
      >
        {/* Background Image */}
        <div
  className="absolute inset-0 z-0 bg-cover bg-center animate-[slowZoom_12s_ease-in-out_infinite_alternate]"
  style={{
    backgroundImage: `url(${heroImage})`,
  }}
/>

{/* Dark Overlay */}
<div className="absolute inset-0 z-0 bg-black/70" />

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="relative z-10 max-w-4xl"
        >

          {/* Small Heading */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-16 h-[1px] bg-[#C8A96B]" />
            <p className="text-[#C8A96B] uppercase tracking-[6px] text-sm">
              CasaVybe Studio
            </p>
            <div className="w-16 h-[1px] bg-[#C8A96B]" />
          </div>

          {/* Main Heading */}
          <h1 className="serif text-5xl md:text-7xl lg:text-8xl font-light leading-tight">
            Crafting Spaces
            <br />
            That Tell Stories
          </h1>

          {/* Sub Text */}
          <p className="mt-8 text-zinc-400 text-lg max-w-xl mx-auto leading-8">
            Since 2016, we’ve been transforming empty spaces into
            timeless luxury experiences through refined design,
            architectural precision, and emotional storytelling.
          </p>

        </motion.div>
      </section>

      {/* PHILOSOPHY SECTION */}
<section className="bg-black py-32 px-6 md:px-16 overflow-hidden">

  <div className="max-w-[1400px] mx-auto grid md:grid-cols-2 gap-20 items-center">

    {/* IMAGE */}
    <motion.div
      initial={{ opacity: 0, x: -80 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="relative overflow-hidden"
    >
      <img
        src={philosophyImage}
        alt="CasaVybe Philosophy"
        className="w-full h-[700px] object-cover hover:scale-105 transition duration-700"
      />
    </motion.div>

    {/* CONTENT */}
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >

      {/* Small Heading */}
      <div className="flex items-center gap-4 mb-8">
  <div className="w-16 h-[1px] bg-[#C8A96B]"></div>

  <span className="text-[#C8A96B] uppercase tracking-[0.35em] text-sm">
    Our Philosophy
  </span>

  <div className="w-16 h-[1px] bg-[#C8A96B]"></div>
</div>

      {/* Main Heading */}
      <h2 className="serif text-5xl md:text-6xl leading-tight font-light mb-10">

        We Don’t Decorate.
        <br />

        <span className="italic text-[#C8A96B]">
          We Curate.
        </span>

      </h2>

      {/* Paragraphs */}
      <div className="space-y-8 text-zinc-400 leading-9 text-lg">

        <p>
          At CasaVybe Studio, every project begins with listening.
          We believe truly meaningful interiors are not just visually
          beautiful — they should feel personal, emotional,
          and deeply connected to the people who live within them.
        </p>

        <p>
          From compact urban homes to premium commercial spaces,
          we bring together refined materials, architectural precision,
          and timeless aesthetics to create experiences that inspire
          comfort, elegance, and identity.
        </p>

      </div>

            </motion.div>

  </div>

</section>

{/* HOW WE WORK SECTION */}

<section className="bg-[#0A0A0A] py-32 px-6 md:px-16">

  <div className="max-w-[1400px] mx-auto">

    {/* TOP LABEL */}

    <div className="flex items-center gap-4 mb-10">
      <div className="w-16 h-[1px] bg-[#C8A96B]"></div>

      <span className="text-[#C8A96B] uppercase tracking-[0.35em] text-sm">
        Our Process
      </span>

      <div className="w-16 h-[1px] bg-[#C8A96B]"></div>
    </div>

    {/* HEADING */}

    <motion.h2
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="text-6xl md:text-7xl font-extralight tracking-tight mb-24"
    >
      How We Work
    </motion.h2>

    {/* PROCESS GRID */}

    <div className="grid grid-cols-1 md:grid-cols-5 gap-10">

      {[
        {
          number: "01",
          title: "Discovery",
          text: "Understanding your vision, lifestyle, spatial needs, and design aspirations.",
        },

        {
          number: "02",
          title: "Concept",
          text: "Crafting moodboards, layouts, material palettes, and spatial direction.",
        },

        {
          number: "03",
          title: "Design",
          text: "Detailed drawings, 3D visualisation, and refined design development.",
        },

        {
          number: "04",
          title: "Execution",
          text: "Precision craftsmanship, premium materials, and flawless implementation.",
        },

        {
          number: "05",
          title: "Handover",
          text: "Final styling, finishing touches, quality checks, and project delivery.",
        },
      ].map((step, index) => (

        <motion.div
        key={index}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        whileHover={{
       y: -8,
       transition: { duration: 0.12 }
       }}
        transition={{ duration: 0.8, delay: index * 0.15 }}
        viewport={{ once: true }}
        className="border-t border-white/10 pt-8"
        >

          <h3 className="text-[#C8A96B] text-5xl font-extralight mb-8 opacity-90">
            {step.number}
          </h3>

          <h4 className="text-[30px] text-white mb-5 font-extralight tracking-tight">
            {step.title}
          </h4>

          <p className="text-zinc-400 leading-8 text-[15px]">
            {step.text}
          </p>

        </motion.div>

      ))}

    </div>

  </div>

</section>

{/* TEAM SECTION */}

<section className="bg-black py-32 px-6 md:px-16 overflow-hidden">

  <div className="max-w-[1400px] mx-auto">

    {/* TOP LABEL */}

    <div className="flex items-center gap-4 mb-10">
      <div className="w-16 h-[1px] bg-[#C8A96B]"></div>

      <span className="text-[#C8A96B] uppercase tracking-[0.35em] text-sm">
        The Team
      </span>

      <div className="w-16 h-[1px] bg-[#C8A96B]"></div>
    </div>

    {/* HEADING */}

    <motion.h2
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="text-6xl md:text-7xl font-extralight tracking-tight mb-24"
    >
      The People Behind
    </motion.h2>

    {/* TEAM GRID */}

    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

      {[
        {
          initial: "H",
          name: "Hitesh",
          role: "Founder of CasaVybe Studios",
          description:
            "Driven by a passion for refined interiors and meaningful spaces, Hitesh focuses on creating timeless environments that blend luxury, functionality, and emotional connection.",
        },

        {
          initial: "R",
          name: "Rajendran",
          role: "Interior Advisor",
          description:
            "With years of industry expertise, Rajendran brings precision, craftsmanship, and execution excellence into every CasaVybe project.",
        },

        {
          initial: "A",
          name: "Arjun",
          role: "Project Manager",
          description:
            "Focused on seamless coordination and flawless delivery, Arjun ensures every project maintains CasaVybe’s premium quality standards.",
        },
      ].map((member, index) => (

        <motion.div
          key={index}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{
            y: -10,
            borderColor: "#C8A96B",
            transition: { duration: 0.15 }
          }}
          transition={{ duration: 0.8, delay: index * 0.15 }}
          viewport={{ once: true }}
          className="border border-white/10 bg-[#0A0A0A] p-10 md:p-12"
        >

          {/* INITIAL */}

          <div className="w-20 h-20 rounded-full border border-[#C8A96B]/30 flex items-center justify-center mb-10">

            <span className="text-[#C8A96B] text-2xl font-light">
              {member.initial}
            </span>

          </div>

          {/* NAME */}

          <h3 className="text-3xl font-extralight tracking-tight mb-3">
            {member.name}
          </h3>

          {/* ROLE */}

          <p className="text-[#C8A96B] uppercase tracking-[0.2em] text-xs mb-8">
            {member.role}
          </p>

          {/* DESCRIPTION */}

          <p className="text-zinc-400 leading-8 text-[15px]">
            {member.description}
          </p>

        </motion.div>

      ))}

    </div>

  </div>

</section>

{/* STATS SECTION */}

<section className="bg-[#0A0A0A] py-24 px-6 md:px-16 border-t border-white/5">

  <div className="max-w-[1400px] mx-auto">

    <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">

      {[
        {
          number: "150+",
          label: "Projects Delivered",
        },

        {
          number: "8+",
          label: "Years Experience",
        },

        {
          number: "98%",
          label: "Client Satisfaction",
        },

        {
          number: "12",
          label: "Design Awards",
        },
      ].map((item, index) => (

        <motion.div
          key={index}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: index * 0.15 }}
          viewport={{ once: true }}
          whileHover={{
            y: -5,
            transition: { duration: 0.12 }
          }}
          className="group"
        >

          {/* NUMBER */}

          <h2 className="text-5xl md:text-6xl font-extralight text-[#C8A96B] mb-5 tracking-tight">

            {item.number}

          </h2>

          {/* LABEL */}

          <p className="uppercase tracking-[0.25em] text-xs text-zinc-500 group-hover:text-zinc-300 transition duration-300">

            {item.label}

          </p>

        </motion.div>

      ))}

    </div>

  </div>

</section>

{/* FINAL CTA SECTION */}

<section className="relative py-40 px-6 md:px-16 overflow-hidden">

  {/* BACKGROUND IMAGE */}

  <div
  className="absolute inset-0 z-0 bg-cover bg-center scale-110"
  style={{
    backgroundImage: `url(${heroImage})`,
  }}
/>

{/* DARK OVERLAY */}

<div className="absolute inset-0 z-0 bg-black/75" />

  {/* CONTENT */}

  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
    viewport={{ once: true }}
    className="relative z-10 max-w-[1000px] mx-auto text-center"
  >

    {/* SMALL LABEL */}

    <div className="flex items-center justify-center gap-4 mb-10">

      <div className="w-16 h-[1px] bg-[#C8A96B]" />

      <span className="text-[#C8A96B] uppercase tracking-[0.35em] text-sm">
        CasaVybe Studio
      </span>

      <div className="w-16 h-[1px] bg-[#C8A96B]" />

    </div>

    {/* HEADING */}

    <h2 className="text-5xl md:text-7xl font-extralight tracking-tight leading-tight mb-10">

      Let’s Create Something
      <br />

      <span className="text-[#C8A96B] italic">
        Timeless.
      </span>

    </h2>

    {/* PARAGRAPH */}

    <p className="text-zinc-300 text-lg leading-9 max-w-3xl mx-auto mb-14">

      From luxury interiors to architectural transformations,
      CasaVybe Studio crafts spaces that feel refined,
      emotional, and deeply connected to the people within them.

    </p>

    {/* BUTTON */}

    <motion.button
      whileHover={{
        scale: 1.04,
        transition: { duration: 0.15 }
      }}
      whileTap={{ scale: 0.98 }}
      className="bg-[#C8A96B] text-black px-12 py-5 uppercase tracking-[0.3em] text-sm hover:bg-[#d4b57a] transition duration-300"
    >

      Book A Consultation

    </motion.button>

  </motion.div>

</section>

<Footer />

</div>
  </>
);
}