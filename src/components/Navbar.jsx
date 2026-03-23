"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { HiMenu, HiX, HiHome, HiUser, HiBriefcase, HiMail } from "react-icons/hi";
import { usePathname } from "next/navigation";

const links = [
  { name: "Home", href: "/", icon: <HiHome className="w-5 h-5" /> },
  { name: "Content", href: "/content", icon: <HiBriefcase className="w-5 h-5" /> },
  { name: "About", href: "/about", icon: <HiUser className="w-5 h-5" /> },
  { name: "Contact", href: "/contact", icon: <HiMail className="w-5 h-5" /> },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-3 bg-white/90 backdrop-blur-lg shadow-lg' : 'py-5 bg-transparent'}`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link 
              href="/" 
              className="group relative flex items-center gap-2"
            >
              <div className="relative">
                <div  style={{ fontFamily: "'Audiowide', cursive" }} className="text-2xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent font-family-'Audiowide'">
                  S!NETH
                </div>
                <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 group-hover:w-full transition-all duration-300" />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {links.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group relative px-4 py-2 rounded-full transition-all duration-300"
                  >
                    {/* Active Indicator */}
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-200"
                      />
                    )}

                    {/* Hover Effect */}
                    <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-gray-100 to-gray-50" />

                    {/* Content */}
                    <div className="relative flex items-center gap-2">
                      <span className={`transition-colors duration-300 ${isActive ? 'text-blue-600' : 'text-gray-600 group-hover:text-gray-900'}`}>
                        {link.icon}
                      </span>
                      <span className={`font-medium transition-colors duration-300 ${isActive ? 'text-blue-600' : 'text-gray-700 group-hover:text-gray-900'}`}>
                        {link.name}
                      </span>
                    </div>

                    {/* Bottom Indicator */}
                    {isActive && (
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" />
                    )}
                  </Link>
                );
              })}

              {/* CTA Button */}
              <Link
                href="/contact"
                className="ml-4 px-6 py-2.5 rounded-full bg-gradient-to-r from-gray-900 to-gray-800 text-white font-medium text-sm hover:shadow-lg hover:shadow-gray-900/25 hover:scale-105 transition-all duration-300"
              >
                Get In Touch
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-r from-gray-100 to-gray-50 border border-gray-200 hover:border-gray-300 transition-all duration-300"
              aria-label="Toggle Menu"
            >
              {open ? (
                <HiX className="w-5 h-5 text-gray-700" />
              ) : (
                <HiMenu className="w-5 h-5 text-gray-700" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {open && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
            onClick={() => setOpen(false)}
          />
          
          {/* Mobile Menu Panel */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-gradient-to-b from-white via-gray-50 to-white shadow-2xl z-50 md:hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-100">
              <div className="flex justify-between items-center">
                <div className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-800 bg-clip-text text-transparent">
                  SYNETH
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-100 hover:bg-gray-200 transition-colors duration-200"
                >
                  <HiX className="w-5 h-5 text-gray-700" />
                </button>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="p-6">
              <div className="space-y-2">
                {links.map((link) => {
                  const isActive = pathname === link.href;

                  return (
                    <Link 
                      key={link.href}
                      href={link.href}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                        isActive
                          ? 'bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-200'
                          : 'hover:bg-gray-100'
                      }`}
                      onClick={() => setOpen(false)}
                    >
                      <div className={`p-2 rounded-lg ${isActive ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600'}`}>
                        {link.icon}
                      </div>
                      <span className={`font-medium ${isActive ? 'text-blue-600' : 'text-gray-700'}`}>
                        {link.name}
                      </span>
                      {isActive && (
                        <div className="ml-auto w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500" />
                      )}
                    </Link>
                  );
                })}
              </div>

              {/* Mobile CTA */}
              <div className="mt-8 pt-6 border-t border-gray-100">
                <Link
                  href="/contact"
                  className="block w-full py-3.5 rounded-full bg-gradient-to-r from-gray-900 to-gray-800 text-white font-medium text-center hover:shadow-lg hover:shadow-gray-900/25 transition-all duration-300"
                  onClick={() => setOpen(false)}
                  style={{ fontFamily: "'Audiowide', cursive" }}
                >
                  Start a Project
                </Link>
              </div>

              {/* Footer Info */}
              <div className="mt-8 pt-6 border-t border-gray-100">
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">EMAIL</p>
                    <p className="text-sm font-medium text-gray-800">
                      sinethvidushan9088@gmail.com
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">LOCATION</p>
                    <p className="text-sm font-medium text-gray-800">
                      Veyangoda, Sri Lanka
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </>
  );
}

// Add Framer Motion import at top if not already imported
import { motion } from "framer-motion";