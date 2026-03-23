"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link"; // <-- Import Link

const items = [
  {
    title: "Developing",
    desc: "Building scalable, performance-focused web and mobile applications.",
    image: "/images/devimg.jpg",
    parallaxSpeed: 0.0,
    accentColor: "bg-gradient-to-br from-blue-400/20 to-cyan-400/20",
    pagePath: "/developing" // <-- Dedicated page
  },
  {
    title: "Designing",
    desc: "Minimal, modern UI/UX with strong visual hierarchy and motion.",
    image: "/images/designimg.jpg",
    parallaxSpeed: 0.0,
    accentColor: "bg-gradient-to-br from-purple-400/20 to-pink-400/20",
    pagePath: "/designing"
  },
  {
    title: "Arts",
    desc: "Exploring creativity through digital and visual art forms.",
    image: "/images/arts.jpeg",
    parallaxSpeed: 0.0,
    accentColor: "bg-gradient-to-br from-emerald-400/20 to-teal-400/20",
    pagePath: "/arts"
  },
  {
    title: "Productions",
    desc: "Crafting content, systems, and experiences from idea to execution.",
    image: "/images/production.jpeg",
    parallaxSpeed: 0.0,
    accentColor: "bg-gradient-to-br from-amber-400/20 to-orange-400/20",
    pagePath: "/productions"
  },
  {
    title: "Entertainment",
    desc: "Finding inspiration through movies, music, and interactive media.",
    image: "/images/entertainment.jpg",
    parallaxSpeed: 0.0,
    accentColor: "bg-gradient-to-br from-rose-400/20 to-red-400/20",
    pagePath: "/entertainment"
  },
  {
    title: "Exploring",
    desc: "Continuous learning, experimenting, and creative exploration.",
    image: "/images/explore.jpeg",
    parallaxSpeed: 0,
    accentColor: "bg-gradient-to-br from-violet-400/20 to-indigo-400/20",
    pagePath: "/exploring"
  },
];

export default function Content() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <section ref={containerRef} className="relative min-h-screen bg-black overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black" />
      <motion.div style={{ y: bgY }} className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:60px_60px]" />
      </motion.div>

      {/* Floating shapes */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 rounded-full bg-white/5 blur-3xl" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 rounded-full bg-white/5 blur-3xl" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        {/* Title Section */}
        <motion.div style={{ y: titleY }} className="max-w-4xl mx-auto mb-16 md:mb-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-gradient-to-r from-white to-transparent" />
            <span className="text-sm text-gray-400 tracking-widest font-light">EXPERTISE & PASSIONS</span>
          </motion.div>

          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight mb-4">
            <span className="text-white">What I</span>
            <span className="block text-transparent bg-gradient-to-r from-white via-gray-300 to-gray-400 bg-clip-text">Specialize In</span>
          </motion.h2>

          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.6 }} className="text-gray-400 max-w-xl text-base sm:text-lg leading-relaxed">
            A balanced fusion of technical precision and creative exploration — where logic meets artistry.
          </motion.p>
        </motion.div>

        {/* Cards Grid */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {items.map((item, i) => (
              <Link key={item.title} href={item.pagePath}>
                <ParallaxCard item={item} index={i} /> {/* No <a> inside Link */}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
// ParallaxCard component (same as before)
function ParallaxCard({ item, index }) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", `${item.parallaxSpeed * 20}%`]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ y: -5 }}
      className="group relative h-[320px] sm:h-[360px] md:h-[400px] rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer"
    >
      {/* Background Image */}
      <motion.div style={{ y: imageY, opacity }} className="absolute inset-0">
        <div className="relative w-full h-full">
          <img src={item.image} alt={item.title} className="absolute inset-0 w-full h-full object-cover" />
          <div className={`absolute inset-0 ${item.accentColor}`} />
          <div className="absolute inset-0 opacity-10">
            <div className="w-full h-full bg-[radial-gradient(circle_at_center,#ffffff20_1px,transparent_1px)] bg-[size:40px_40px]" />
          </div>
        </div>
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-between">
        <div>
          <div className="text-xs sm:text-sm text-gray-300 mb-4 font-mono opacity-70">0{index + 1}</div>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-medium text-white mb-3">{item.title}</h3>
          <p className="text-gray-300 leading-relaxed text-sm sm:text-base opacity-90">{item.desc}</p>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <span className="text-xs sm:text-sm text-gray-400 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-10px] group-hover:translate-x-0">
            Learn more →
          </span>
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/20 transition-all duration-300">
            <svg className="w-3 h-3 sm:w-4 sm:h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>
      </div>

      <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 ${item.accentColor}`} />
      <div className="absolute inset-0 rounded-xl sm:rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-[1px]">
        <div className="w-full h-full rounded-xl sm:rounded-2xl bg-gradient-to-br from-white/30 to-transparent" />
      </div>
    </motion.div>
  );
}