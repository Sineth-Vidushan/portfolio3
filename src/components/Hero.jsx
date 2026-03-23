"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";

export default function Hero() {
  const ref = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  // FIXED: Proper mobile detection
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // FIXED: Removed redundant motion values
  const mouseX = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20 });

  // FIXED: Simplified transforms
  const opacity = useTransform(scrollYProgress, [0, 0.3, 1], [1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 150]);

  // FIXED: Properly scoped variables
  const bgImageFar = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const bgImageMid = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const bgImageNear = useTransform(scrollYProgress, [0, 1], [0, 200]);

  const mouseXParallaxFar = useTransform(smoothX, v => v * 0.03);
  const mouseXParallaxMid = useTransform(smoothX, v => v * 0.05);
  const mouseXParallaxNear = useTransform(smoothX, v => v * 0.08);

  return (
    <section
      id="home" // FIXED: Removed # from id
      ref={ref}
      onMouseMove={(e) => {
        if (isMobile) return; // FIXED: Skip on mobile
        const { innerWidth, innerHeight } = window;
        const x = e.clientX - innerWidth / 2;
        mouseX.set(x);
      }}
      onMouseLeave={() => {
        mouseX.set(0);
      }}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gray-900"
    >
      {/* Your existing content with fixed styling */}
      <motion.h1
        style={{ opacity, y }}
        className="text-6xl md:text-8xl lg:text-9xl font-bold text-white"
      >
        SINETH
      </motion.h1>
      
      <motion.h1
        style={{ opacity }}
        className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-300 mt-4"
      >
        VIDUSHAN
      </motion.h1>
      
      {/* ... rest of your content ... */}
    </section>
  );
}