"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Instagram, Phone, Mail, MapPin, Menu, X, Clock } from "lucide-react";
import VideoCard from "../components/VideoCard";

// Animation variants for reuse
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] } 
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function Home() {
  const containerRef = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [offset, setOffset] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  const videoSources = [
    "/video/efforts/web2.mp4",
    "/video/efforts/web3.mp4",
    "/video/efforts/web4.mp4",
    "/video/efforts/web_1.mp4",
  ];

  const navLinks = [
    { name: "Home", id: "hero" },
    { name: "Why Us", id: "why" },
    { name: "Services", id: "services" },
    { name: "Process", id: "process" },
    { name: "BTS", id: "bts" },
    { name: "About", id: "about" },
    { name: "Contact", id: "contact" },
  ];

  // Handle scroll offset for navbar
  useEffect(() => {
    const handleScroll = () => setOffset(window.pageYOffset);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll to section with menu close delay
  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      // Close menu first so layout settles
      setIsMenuOpen(false);
      
      // Small delay ensures menu closing animation doesn't jerk scroll position
      setTimeout(() => {
        element.scrollIntoView({ 
          behavior: "smooth", 
          block: "start" 
        });
      }, 100);
    }
  };

  return (
    <div className="min-h-screen scroll-smooth bg-black text-white selection:bg-[#49b1f2] selection:text-black">
      {/* NAVBAR */}
      <nav className="fixed top-0 z-[100] w-full border-b border-[#49b1f2]/30 bg-black/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => scrollTo("hero")}
            className="flex cursor-pointer items-center gap-3"
          >
            <img src="/logo.png" className="w-10 md:w-12" alt="Logo" />
            <span className="text-base font-semibold text-white md:text-lg">
              The AM Productions
            </span>
          </motion.button>

          {/* Desktop Navigation */}
          <div className="hidden gap-8 text-sm font-medium md:flex">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="relative transition hover:text-[#49b1f2] group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-[#49b1f2] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-white"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="relative z-[100] overflow-hidden border-b border-[#49b1f2]/30 bg-black md:hidden"
            >
              <div className="flex flex-col gap-4 p-4 text-sm font-medium">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className="border-b border-white/10 py-2 text-left transition hover:text-[#49b1f2] last:border-0"
                  >
                    {link.name}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* HERO SECTION */}
      <section id="hero" className="relative scroll-mt-24 flex h-screen items-center justify-center overflow-hidden text-white">
        <motion.div
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('hero-bg.png')" }}
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="absolute inset-0 bg-[#49b1f2]/10" />

        <div className="relative z-10 max-w-4xl px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mb-6 text-4xl font-semibold leading-tight sm:text-5xl md:text-7xl"
          >
            Visual Stories <br />
            <span className="text-[#49b1f2] text-3xl sm:text-4xl md:text-6xl">
              That Feel Cinematic
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mx-auto max-w-2xl text-base text-white/80 md:text-xl"
          >
            The AM Productions manages your social media presence through cinematic visuals.
          </motion.p>
        </div>

        {/* Scroll Indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          onClick={() => scrollTo("why")}
          className="absolute bottom-12 left-1/2 flex -translate-x-1/2 cursor-pointer flex-col items-center gap-2"
        >
          <span className="text-xs tracking-wide text-white/70">Scroll</span>
          <div className="flex h-9 w-5 justify-center rounded-full border border-[#49b1f2]/80">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="mt-2 h-2.5 w-1 rounded-full bg-[#49b1f2]"
            />
          </div>
        </motion.button>
      </section>

      {/* WHY US SECTION */}
      <section id="why" className="mx-auto max-w-6xl scroll-mt-24 bg-black px-6 py-16 md:py-24">
        <motion.h2 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }} 
          variants={fadeInUp}
          className="mb-12 text-3xl font-bold text-white md:text-center md:text-4xl"
        >
          Why You Should Work With Us?
        </motion.h2>
        
        <motion.div 
          variants={staggerContainer} 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-10"
        >
          {[
            { title: "Instagram Focused", desc: "We design content that delivers strong reach & high engagement." },
            { title: "Brand Spotlight", desc: "We highlight your product & services beautifully." },
            { title: "Creative Direction", desc: "From idea to edit we craft content that tells a story." },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              variants={fadeInUp}
              whileHover={{ y: -10, borderColor: "rgba(73, 177, 242, 0.6)" }}
              className="rounded-xl border border-[#49b1f2]/30 bg-white/5 p-8 transition-colors duration-300"
            >
              <h3 className="mb-4 text-xl font-semibold text-[#49b1f2]">{item.title}</h3>
              <p className="text-white/70">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* PARALLAX SECTION */}
      <section
        className="relative flex min-h-[200px] h-[30vh] items-center justify-center bg-fixed bg-center bg-cover text-center text-2xl font-semibold text-white md:h-[400px] md:text-4xl"
        style={{ backgroundImage: "url('1.jpeg')" }}
      >
        <div className="absolute inset-0 bg-black/65 border-y border-[#49b1f2]/20" />
        <motion.span 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative z-10 px-4 text-sm md:text-2xl lg:text-4xl uppercase tracking-widest"
        >
          Crafting Cinematic Content
        </motion.span>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="mx-auto max-w-7xl scroll-mt-24 bg-black px-6 py-16 md:py-24">
        <motion.h2 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={fadeInUp} 
          className="mb-12 text-3xl font-bold text-white md:text-center md:text-4xl"
        >
          Our Services
        </motion.h2>

        <motion.div 
          variants={staggerContainer} 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          className="flex flex-col gap-8 md:gap-10"
        >
          {/* Row 1: 3 cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 justify-items-center">
            {[
              { img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32", title: "Production", desc: "We create high-quality visual content that captures attention and represents your brand professionally." },
              { img: "/services/organic.jpeg", title: "Organic Marketing", desc: "Consistent content and strategy to grow your audience and build strong brand presence organically." },
              { img: "/services/performance.jpeg", title: "Performance Marketing", desc: "Data-driven ad campaigns focused on generating leads, sales, and measurable ROI." },
            ].map((service, i) => (
              <motion.div 
                key={i} 
                variants={fadeInUp} 
                whileHover={{ y: -5 }} 
                className="group overflow-hidden rounded-xl border border-[#49b1f2]/30 bg-white/5 transition-all duration-300 hover:shadow-lg hover:shadow-[#49b1f2]/10 md:h-[420px] md:w-[360px]"
              >
                <div className="overflow-hidden h-48 md:h-[220px]">
                  <img 
                    src={service.img} 
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" 
                    alt={service.title} 
                  />
                </div>
                <div className="p-6">
                  <h3 className="mb-3 text-xl font-semibold text-[#49b1f2] leading-tight">{service.title}</h3>
                  <p className="text-sm text-white/80 leading-relaxed">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Row 2: 2 cards centered */}
          <div className="flex flex-col md:flex-row gap-8 md:gap-10 justify-center">
            {[
              { img: "/services/web-dev.jpg", title: "Website Dev. & Management", desc: "Modern, responsive websites designed to convert, along with complete maintenance and support." },
              { img: "/services/GMB.jpg", title: "GMB Profile Management", desc: "Optimize and manage your Google My Business profile to boost local visibility and customer reach." },
            ].map((service, i) => (
              <motion.div 
                key={i} 
                variants={fadeInUp} 
                whileHover={{ y: -5 }} 
                className="group overflow-hidden rounded-xl border border-[#49b1f2]/30 bg-white/5 transition-all duration-300 hover:shadow-lg hover:shadow-[#49b1f2]/10 md:h-[420px] md:w-[360px]"
              >
                <div className="overflow-hidden h-48 md:h-[220px]">
                  <img 
                    src={service.img} 
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" 
                    alt={service.title} 
                  />
                </div>
                <div className="p-6">
                  <h3 className="mb-3 text-xl font-semibold text-[#49b1f2] leading-tight">{service.title}</h3>
                  <p className="text-sm text-white/80 leading-relaxed">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Row 3: 1 card centered */}
          <div className="flex justify-center">
            {[
              { img: "/services/SEO.jpg", title: "SEO", desc: "Improve your search rankings and drive long-term organic traffic with proven SEO strategies." },
            ].map((service, i) => (
              <motion.div 
                key={i} 
                variants={fadeInUp} 
                whileHover={{ y: -5 }} 
                className="group overflow-hidden rounded-xl border border-[#49b1f2]/30 bg-white/5 transition-all duration-300 hover:shadow-lg hover:shadow-[#49b1f2]/10 md:h-[420px] md:w-[360px]"
              >
                <div className="overflow-hidden h-48 md:h-[220px]">
                  <img 
                    src={service.img} 
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" 
                    alt={service.title} 
                  />
                </div>
                <div className="p-6">
                  <h3 className="mb-3 text-xl font-semibold text-[#49b1f2] leading-tight">{service.title}</h3>
                  <p className="text-sm text-white/80 leading-relaxed">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* PROCESS SECTION */}
      <section id="process" className="bg-[#0a0a0a] scroll-mt-24 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }} 
            variants={fadeInUp}
            className="mb-16 text-center"
          >
            <h2 className="mb-6 text-3xl font-bold text-white md:text-5xl">Our Process</h2>
            <p className="mx-auto max-w-xl text-sm text-white/70 md:text-base">
              From idea to final delivery — every project follows a simple, refined process.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer} 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-4"
          >
            {[
              { title: "Content Planning", desc: "Strategizing and organizing content to align with brand goals, target audience, and platform trends." },
              { title: "Production", desc: "Execution phase where content ideas are brought to life through capturing visuals." },
              { title: "Post Production", desc: "Raw content is refined into its final, polished form through editing, color grading, and sound design." },
              { title: "Administration", desc: "Involves managing a brand's online presence through consistent posting and performance tracking." },
            ].map((step, idx) => (
              <motion.div key={idx} variants={fadeInUp} className="text-center group">
                <motion.div 
                  whileInView={{ scale: [1, 1.2, 1], rotate: [0, 10, 0] }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#49b1f2] text-lg font-bold text-black transition-transform group-hover:scale-110 md:h-20 md:w-20 md:text-xl"
                >
                  0{idx + 1}
                </motion.div>
                <h3 className="mb-3 text-lg font-semibold text-white md:text-xl">{step.title}</h3>
                <p className="text-xs leading-relaxed text-white/70 md:text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* BTS SECTION */}
      <section ref={containerRef} id="bts" className="relative scroll-mt-24 bg-black">
        {/* Sticky Parallax Header */}
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
          <motion.img
            style={{ scale: bgScale }}
            src="/image.png"
            className="absolute inset-0 h-full w-full object-cover opacity-20 grayscale"
            alt="BTS background"
          />

          <div className="relative z-10 flex h-full w-full items-center justify-center">
            <motion.div
              style={{ y: textY }}
              className="flex flex-col items-center px-4 text-center"
            >
              <h2 className="select-none text-[18vw] font-black uppercase leading-[0.8] tracking-tighter text-[#49b1f2]/40">
                EFFORTS
              </h2>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 1 }}
                className="mt-4 flex flex-col items-center md:mt-0"
              >
                <span className="text-sm font-light uppercase tracking-[0.5em] text-[#49b1f2]/70 md:text-xl">
                  Behind The Scene
                </span>
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "3rem" }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="mt-4 h-[1px] bg-[#49b1f2]/40" 
                />
              </motion.div>
            </motion.div>
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        </div>

        {/* Video Grid */}
        <div className="relative z-20 -mt-[100vh] flex flex-col items-center">
          <div className="h-[60vh]" />
          {videoSources.map((src, index) => (
            <VideoCard key={index} url={src} index={index} />
          ))}
          <div className="h-[40vh]" />
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="overflow-hidden bg-black scroll-mt-24 py-20 md:py-28">
  <div className="mx-auto max-w-7xl px-6">
    <div className="grid grid-cols-1 gap-12">
      
      {/* Image Section Removed
      <motion.div 
        initial={{ opacity: 0, x: -60 }} 
        whileInView={{ opacity: 1, x: 0 }} 
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        <img
          src="/team-pic.jpeg"
          alt="About"
          className="h-[300px] w-full rounded-3xl object-cover shadow-2xl border border-[#49b1f2]/20 md:h-[420px]"
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="absolute -bottom-4 -right-4 rounded-2xl border border-[#49b1f2]/30 bg-black p-4 shadow-xl md:-bottom-6 md:-right-6 md:p-6"
        >
          <p className="text-xl font-semibold text-[#49b1f2]">Core Team</p>
        </motion.div>
      </motion.div>
      */}

      {/* Recreated About Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-4xl text-center"
      >
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-[#49b1f2]">
          About Us
        </p>

        <h2 className="mb-6 text-3xl font-semibold leading-tight text-white md:text-5xl">
          About The AM Productions
        </h2>

        <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
          The AM Productions elevates your social media with cinematic storytelling.
          We create visually compelling content that captures attention and reflects
          your brand's identity. From concept to execution, every frame is crafted
          to engage, inspire, and leave a lasting impression.
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {[
            { val: "250+", label: "Projects" },
            { val: "15+", label: "Clients" },
            { val: "FHD", label: "Quality" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
            >
              <p className="text-3xl font-semibold text-[#49b1f2] md:text-4xl">
                {stat.val}
              </p>
              <p className="mt-2 text-sm text-white/50 md:text-base">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </div>
</section>

      {/* CONTACT SECTION */}
      <section id="contact" className="bg-[#0a0a0a] scroll-mt-24 py-16 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mb-10 text-center text-3xl font-semibold text-white md:mb-20 md:text-5xl"
          >
            Contact
          </motion.h2>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 md:gap-16">
            {/* Contact Info Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex flex-col justify-center space-y-6 rounded-3xl border border-[#49b1f2]/20 bg-black p-6 shadow-xl sm:p-8 md:space-y-8 md:p-10"
            >
              {[
                { Icon: Instagram, label: "Instagram", val: "@the_am_productions", link: "https://www.instagram.com/the_am_productions" },
                { Icon: Phone, label: "Phone", val: "+91 98924 22277" },
                { Icon: Mail, label: "Email", val: "theamproductions0105@gmail.com" },
                { Icon: MapPin, label: "Location", val: "Seawoods, Navi Mumbai" },
                { Icon: Clock, label: "Business Hours", val: "Mon - Sat: 12:00 PM - 7:00 PM" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 md:items-center md:gap-5">
                  <div className="shrink-0 rounded-xl bg-[#49b1f2]/10 p-3 text-[#49b1f2]">
                    <item.Icon size={20} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] uppercase tracking-wider text-white/50 md:text-xs">{item.label}</p>
                    {item.link ? (
                      <a 
                        href={item.link} 
                        className="block break-all text-sm font-medium text-white transition hover:text-[#49b1f2] hover:underline md:text-lg"
                      >
                        {item.val}
                      </a>
                    ) : (
                      <p className="break-words text-sm font-medium text-white md:text-lg">
                        {item.val}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Google Maps */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="h-[300px] w-full overflow-hidden rounded-3xl border border-[#49b1f2]/20 shadow-xl sm:h-[350px] md:h-full lg:min-h-[450px]"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.9983244385567!2d73.0162775!3d19.019795500000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c3b96e686d81%3A0x232901e9099bb651!2sThe%20AM%20Productions!5e0!3m2!1sen!2sin!4v1774871174307!5m2!1sen!2sin"
                width="100%"
                height="100%"
                loading="lazy"
                className="border-0 filter invert-[1] hue-rotate-[180deg] brightness-[0.9] contrast-[1.1]"
                title="The AM Productions"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#49b1f2]/20 bg-black px-6 pb-8 pt-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-3">
          {/* Company Info */}
          <div>
            <h3 className="mb-4 text-xl font-semibold text-white">The AM Productions</h3>
            <p className="text-sm text-white/70">
              Capturing stories through cinematic visuals and authentic storytelling.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="mb-4 font-semibold text-white">Navigation</h4>
            <ul className="grid grid-cols-2 gap-2 text-sm text-white/70">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button onClick={() => scrollTo(link.id)} className="transition hover:text-[#49b1f2]">
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="mb-4 font-semibold text-white">Follow Us</h4>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/the_am_productions">
                <Instagram size={20} className="cursor-pointer text-white/70 transition hover:text-[#49b1f2] hover:scale-110" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mx-auto mt-12 flex max-w-7xl flex-col justify-between border-t border-[#49b1f2]/20 pt-6 text-xs text-white/50 md:flex-row">
          <p>© 2025 AM Productions. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Digital Marketing Agency</p>
        </div>
      </footer>
    </div>
  );
}