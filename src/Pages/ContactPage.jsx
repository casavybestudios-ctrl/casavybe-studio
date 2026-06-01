import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";

import contactHero from "../assets/contact-hero.png";

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <div className="bg-black text-white overflow-hidden">

     {/* HERO */}

<section className="relative min-h-screen flex items-center justify-center text-center px-6 pt-24 overflow-hidden">

{/* Background Image with Slow Zoom */}
<motion.div
className="absolute inset-0 bg-cover bg-center"
style={{
backgroundImage: `url(${contactHero})`,
}}
animate={{
scale: [1, 1.08],
}}
transition={{
duration: 18,
repeat: Infinity,
repeatType: "reverse",
ease: "easeInOut",
}}
/>

{/* Dark Overlay */}

  <div className="absolute inset-0 bg-black/75" />

{/* Extra Luxury Gradient */}

  <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black" />

{/* Content */}
<motion.div
className="relative z-10 max-w-4xl mx-auto"
initial={{ opacity: 0, y: 50 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 1 }}

>

```
<div className="flex items-center justify-center gap-5 mb-8">
```

```
  <div className="w-16 h-[1px] bg-[#C8A96B]" />
  <span className="uppercase tracking-[6px] text-[#C8A96B] text-sm">
    Contact Us
  </span>
  <div className="w-16 h-[1px] bg-[#C8A96B]" />
</div>

<h1 className="text-5xl md:text-7xl lg:text-8xl font-light leading-tight">
  Let's Create
  <br />
  <span className="italic text-[#C8A96B]">
    Extraordinary Spaces.
  </span>
</h1>

<p className="max-w-3xl mx-auto text-zinc-300 mt-8 text-lg leading-8">
  Whether you're planning a dream home, luxury apartment,
  commercial space, or architectural masterpiece,
  CasaVybe Studio is ready to bring your vision to life.
</p>
```

</motion.div>

</section>


        {/* CONTACT INFO */}
        <section className="py-24 px-6 md:px-20">

          <div className="grid md:grid-cols-3 gap-8">

            <motion.div
              whileHover={{ y: -10 }}
              className="border border-zinc-800 p-8 bg-zinc-950 hover:border-[#C8A96B] transition-all"
            >
              <h3 className="text-[#C8A96B] text-xl mb-4">
                Phone
              </h3>

              <p className="text-zinc-300">
                +91 9944 70 8775
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -10 }}
              className="border border-zinc-800 p-8 bg-zinc-950 hover:border-[#C8A96B] transition-all"
            >
              <h3 className="text-[#C8A96B] text-xl mb-4">
                Email
              </h3>

              <p className="text-zinc-300">
                casavybestudios@gmail.com
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -10 }}
              className="border border-zinc-800 p-8 bg-zinc-950 hover:border-[#C8A96B] transition-all"
            >
              <h3 className="text-[#C8A96B] text-xl mb-4">
                Location
              </h3>

              <p className="text-zinc-300">
                Coimbatore, Tamil Nadu
              </p>
            </motion.div>

          </div>
        </section>

        {/* CONTACT FORM */}
        <section className="py-24 px-6 md:px-20">

          <div className="max-w-4xl mx-auto">

            <div className="text-center mb-16">

              <div className="flex items-center justify-center gap-5 mb-6">
                <div className="w-16 h-[1px] bg-[#C8A96B]" />
                <span className="uppercase tracking-[6px] text-[#C8A96B] text-sm">
                  Start Your Project
                </span>
                <div className="w-16 h-[1px] bg-[#C8A96B]" />
              </div>

              <h2 className="text-5xl md:text-6xl font-light">
                Tell Us About
                <br />
                <span className="italic text-[#C8A96B]">
                  Your Vision.
                </span>
              </h2>

            </div>

            <form className="space-y-6">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-zinc-950 border border-zinc-800 p-5 outline-none focus:border-[#C8A96B]"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-zinc-950 border border-zinc-800 p-5 outline-none focus:border-[#C8A96B]"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full bg-zinc-950 border border-zinc-800 p-5 outline-none focus:border-[#C8A96B]"
              />

              <input
                type="text"
                placeholder="Project Type"
                className="w-full bg-zinc-950 border border-zinc-800 p-5 outline-none focus:border-[#C8A96B]"
              />

              <textarea
                rows="6"
                placeholder="Tell us about your project..."
                className="w-full bg-zinc-950 border border-zinc-800 p-5 outline-none focus:border-[#C8A96B]"
              />

              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0px 0px 35px rgba(200,169,107,0.5)",
                }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#C8A96B] text-black px-12 py-5 tracking-[4px] uppercase"
              >
                Send Enquiry
              </motion.button>

            </form>

          </div>
        </section>

{/* WHATSAPP CTA */}
<section className="relative py-36 px-6 border-t border-zinc-900 overflow-hidden">

  {/* Luxury Glow Background */}
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute top-10 left-1/4 w-[500px] h-[500px] bg-[#C8A96B]/10 blur-[180px] rounded-full" />

    <div className="absolute bottom-0 right-1/4 w-[450px] h-[450px] bg-[#C8A96B]/10 blur-[180px] rounded-full" />

    <div className="absolute inset-0 bg-gradient-to-b from-black via-[#080808] to-black" />
  </div>

  {/* Content */}
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    animate={{
      y: [0, -8, 0],
    }}
    className="relative z-10 max-w-5xl mx-auto text-center"
  >
    <div className="flex items-center justify-center gap-5 mb-8">
      <div className="w-16 h-[1px] bg-[#C8A96B]" />
      <span className="uppercase tracking-[6px] text-[#C8A96B] text-sm">
        Quick Connect
      </span>
      <div className="w-16 h-[1px] bg-[#C8A96B]" />
    </div>

    <h2 className="text-5xl md:text-7xl font-light leading-tight">
      Need A Quick
      <br />
      <span className="italic text-[#C8A96B]">
        Discussion?
      </span>
    </h2>

    <p className="text-zinc-400 mt-8 max-w-2xl mx-auto text-lg leading-8">
      Connect with CasaVybe Studio instantly and discuss your dream
      home, commercial space, renovation, or architectural project.
    </p>

    <motion.a
      href="https://wa.me/919944708775"
      target="_blank"
      rel="noreferrer"
      whileHover={{
        scale: 1.06,
        boxShadow: "0px 0px 60px rgba(200,169,107,0.45)",
      }}
      whileTap={{
        scale: 0.97,
      }}
      className="inline-flex items-center gap-3 mt-12 bg-[#C8A96B] text-black px-12 py-5 uppercase tracking-[4px] font-medium transition-all duration-300"
    >
      Chat On WhatsApp
    </motion.a>
  </motion.div>

</section>

<Footer />

      </div>
    </>
  );
}