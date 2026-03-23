// app/developing/page.js
"use client";

import { motion } from "framer-motion";

export default function EntertainmentPage() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] flex items-center justify-center bg-gradient-to-br from-purple-900 to-pink-800">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-5xl md:text-6xl font-bold text-white text-center"
        >
          Designing
        </motion.h1>
      </section>

      {/* Description Section */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-semibold mb-6"
        >
          Building Scalable & Modern Applications
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-300 leading-relaxed text-lg"
        >
          In the developing domain, I focus on crafting high-performance web and mobile applications
          that are scalable, maintainable, and visually polished. From frontend interfaces to backend
          architecture, the goal is to merge functionality with elegance.
        </motion.p>
      </section>

      {/* Features / Skills Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          { title: "Frontend", desc: "React, Next.js, Tailwind CSS, Framer Motion" },
          { title: "Backend", desc: "Node.js, Express, Firebase, REST & GraphQL APIs" },
          { title: "Performance", desc: "Optimized code, lazy loading, caching, scalable architecture" },
          { title: "Testing", desc: "Unit testing, integration testing, E2E testing" },
          { title: "Deployment", desc: "Vercel, Netlify, AWS, CI/CD pipelines" },
          { title: "Collaboration", desc: "Git, GitHub, Agile workflow, code reviews" },
        ].map((feature, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300"
          >
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-300 text-sm">{feature.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Call to Action Section */}
      <section className="w-full py-16 bg-gradient-to-br from-blue-800 to-cyan-700 flex justify-center">
        <motion.a
          href="#contact"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="px-8 py-4 rounded-xl bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-all duration-300 font-medium"
        >
          Work With Me
        </motion.a>
      </section>
    </main>
  );
}
