"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import About from "@/components/About";
import Content from "@/components/Content";
import ContactPage from "@/components/Contact";

export default function Hero() {
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  return (
    <>
      {/* ================= HERO ================= */}
      <section
        ref={heroRef}
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white"
      >
        {/* Background Image */}
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-0 h-[55vh] md:h-[75vh]"
        >
          <div className="absolute inset-0 bg-[url('/images/bg-13.jpg')] bg-cover bg-center" />
        </motion.div>

        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/66 via-white/22 to-white/10" />

        {/* ================= CONTENT ================= */}
        <motion.div
          style={{ y: titleY, opacity }}
          className="relative z-10 w-full max-w-7xl px-6 sm:px-8 lg:px-16 pt-32 md:pt-40 text-center"
        >
          {/* NAME */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-bold tracking-tight text-gray-900"
            style={{ fontFamily: "'Audiowide', cursive" }}
          >
            <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl">
              SINE<span className="text-gray-500">TH</span>
            </span>
            <span className="block mt-2 text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-gray-700">
              VIDUSHAN
            </span>
          </motion.h1>

          {/* ROLE */}
          <p className="mt-6 text-base sm:text-lg md:text-xl text-gray-100 tracking-wide">
            Full-Stack Developer & Creative Designer
          </p>

          {/* TAGLINE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-8 flex justify-center"
          >
            <div className="relative px-6 py-3 rounded-full bg-white/80 backdrop-blur border border-gray-200 shadow-md">
              <span className="text-xs sm:text-sm font-medium tracking-[0.3em] text-gray-800">
                CRAFTING DIGITAL FUTURES
              </span>
            </div>
          </motion.div>

          {/* CTA BUTTONS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="/content"
              className="px-8 py-4 rounded-full bg-gray-900 text-white text-base font-medium transition hover:bg-gray-800"
            >
              Explore Work
            </a>

            <a
              href="/contact"
              className="px-8 py-4 rounded-full border border-gray-800 text-gray-800 text-base font-medium transition hover:bg-gray-800 hover:text-white"
            >
              Get In Touch
            </a>
          </motion.div>
        </motion.div>

        {/* SCROLL INDICATOR */}
        <motion.div
          style={{ opacity }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
          <span className="text-xs tracking-widest text-gray-500 mb-2">
            SCROLL
          </span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-12 bg-gradient-to-b from-gray-800 to-transparent"
          />
        </motion.div>
      
        {/* Contact Info */}
        <motion.div
          style={{ opacity }}
          className="absolute bottom-16 left-8 hidden md:flex items-center gap-8 text-gray-600"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500">EMAIL</p>
              <p className="text-sm font-medium">sinethvidushan9088@gmail.com</p>
            </div>
          </div>
        </motion.div>

        {/* Location */}
        <motion.div
          style={{ opacity }}
          className="absolute bottom-8 left-8 hidden md:flex items-center gap-3 text-gray-700"
        >
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-emerald-500"
            />
            <span className="text-sm tracking-widest">COLOMBO, SRI LANKA</span>
          </div>
        </motion.div>

        {/* Social links */}
        <motion.div
          style={{ opacity }}
          className="absolute bottom-8 right-8 hidden md:flex items-center gap-6"
        >
          {["Github", "LinkedIn", "Twitter", "Dribbble"].map((platform, index) => (
            <motion.a
              key={platform}
              href="#"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 + index * 0.1 }}
              whileHover={{ y: -2 }}
              className="text-sm text-gray-700 hover:text-gray-900 transition-colors duration-300"
            >
              {platform}
            </motion.a>
          ))}
        </motion.div>
      </section>


      {/* ================= SECTIONS ================= */}
      <About />
      <Content />
      <ContactPage />
    </>
  );
}
