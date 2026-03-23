"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiExternalLink, FiChevronDown, FiChevronUp, FiCheckCircle, FiX, FiZoomIn } from "react-icons/fi";

const projects = [
  {
    id: "techshop",
    title: "TechShop AV-Marketplace",
    subtitle: "Modern E-Commerce Platform",
    industry: "E-Commerce",
    liveLink: "https://tech-shop-av.vercel.app/login",
    shortDescription: "A tailored full-stack e-commerce application for scalable, secure technology product sales. Features complete shopping mechanics, NextAuth, and Stripe integration.",
    role: "Full-Stack Developer",
    tech: ["Next.js (App Router)", "React 19", "Tailwind CSS", "Prisma", "PostgreSQL (Supabase)", "Stripe", "NextAuth.js", "Resend"],
    description: `A modern, full-stack e-commerce application built with Next.js, tailored for selling technology products. This project demonstrates a complete shopping experience from product discovery to secure checkout.
    
The platform utilizes a structured relational database with Prisma managing Users (customers and admins), Products, Orders, and OrderItems. It includes dedicated workflows for customers and a secure admin dashboard for real-time inventory and order management.`,
    features: [
      "User Authentication: Secure login using NextAuth with Google OAuth & Credentials.",
      "Product Catalog: Dynamic listings with categories and 'Latest Arrivals'.",
      "Shopping Cart: Fully functional cart management built with React Context API.",
      "Secure Checkout: Integrated Stripe for seamless and secure payment processing.",
      "Order Management: Clean unified tracking of purchases and payment statuses.",
      "Admin Dashboard: Dedicated interface for managing products, categories, and viewing orders.",
      "Responsive UI: Mobile-first premium interface built with Tailwind CSS and Headless UI."
    ],
    architecture: [
       "Frontend: Next.js App Router, React 19, Tailwind CSS",
       "Backend: Next.js API Routes, Server Actions, NextAuth.js",
       "Database: PostgreSQL managed on Supabase with Prisma ORM",
       "Payments & Emailing: Stripe Checkout, Resend APIs"
    ],
    mainImage: "/Devprojects/Av-marketplace/Screenshot 2026-03-19 082913.png",
    gallery: [
      "/Devprojects/Av-marketplace/Screenshot 2026-03-19 083017.png",
      "/Devprojects/Av-marketplace/Screenshot 2026-03-19 083123.png",
      "/Devprojects/Av-marketplace/Screenshot 2026-03-19 083155.png",
      "/Devprojects/Av-marketplace/Screenshot 2026-03-19 083219.png",
      "/Devprojects/Av-marketplace/Screenshot 2026-03-19 083309.png",
      "/Devprojects/Av-marketplace/Screenshot 2026-03-19 083323.png",
      "/Devprojects/Av-marketplace/Screenshot 2026-03-19 083411.png",
      "/Devprojects/Av-marketplace/Screenshot 2026-03-19 083510.png",
      "/Devprojects/Av-marketplace/Screenshot 2026-03-19 083621.png",
      "/Devprojects/Av-marketplace/Screenshot 2026-03-19 083634.png"
    ],
    color: "bg-blue-50/50 text-blue-800",
    accent: "text-blue-600"
  },
  {
    id: "fitjam",
    title: "FitJam",
    subtitle: "The Ultimate Trainer-Client Fitness Platform",
    industry: "Health & Fitness",
    liveLink: null,
    shortDescription: "Bridging the gap between fitness professionals and enthusiasts. A centralized hub for discovering trainers, managing seamless subscriptions, and complete client tracking.",
    role: "Full-Stack Developer",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase Auth", "Stripe Checkout"],
    description: `The fitness coaching industry often struggles with fragmented tools. Trainers use one app for social media, another for payments, and spreadsheets for clients. Members find it hard to discover verified trainers and comprehensively compare pricing. 
    
FitJam solves this by offering a unified ecosystem. For trainers: an Elite Portfolio to showcase certifications and a dashboard for direct Stripe plan management. For members: a seamless portal for fitness class discovery, subscription management, and platform engagement.`,
    features: [
      "Robust Role-Based Authentication: Dual roles (Members/Trainers) secured via Supabase auth, triggers, and Next.js middleware.",
      "Elite Trainer Portfolios: Dynamic showcasing of certifications, achievements, and structural pricing packages.",
      "Integrated Subscriptions (Stripe): Secure checkout, automated lifecycle tracking, and instantaneous database synchronization via Webhooks.",
      "Analytics Dashboard: Real-time visibility into active clients and monthly revenue estimates.",
      "Row Level Security (RLS): Stringent PostgreSQL policies ensuring absolute data privacy and robust authorization access.",
      "Member Discovery: Dedicated feeds and directories for browsing trainers, making direct purchases, and attending fitness classes."
    ],
    architecture: [
       "Frontend: Next.js App Router, SSR, TypeScript strongly typed system, Tailwind CSS",
       "Backend DB: Supabase (PostgreSQL), Realtime, Row Level Security (RLS) policies",
       "Payments: Stripe (@stripe/stripe-js) Automated Products & Subscription Lifecycle",
       "Data Flow: Trigger-based profile creation and complete Webhook subscription syncing"
    ],
    mainImage: "/Devprojects/Fitjam/Screenshot 2026-03-19 092601.png",
    gallery: [
      "/Devprojects/Fitjam/Screenshot 2026-02-23 095837.png",
      "/Devprojects/Fitjam/Screenshot 2026-03-19 092924.png",
      "/Devprojects/Fitjam/Screenshot 2026-03-19 093009.png",
      "/Devprojects/Fitjam/Screenshot 2026-03-19 093157.png",
      "/Devprojects/Fitjam/Screenshot 2026-03-19 095551.png",
      "/Devprojects/Fitjam/Screenshot 2026-03-19 095623.png",
      "/Devprojects/Fitjam/Screenshot 2026-03-19 095653.png",
      "/Devprojects/Fitjam/Screenshot 2026-03-19 095721.png"
    ],
    color: "bg-emerald-50/50 text-emerald-800",
    accent: "text-emerald-600"
  },
  {
    id: "blogweb",
    title: "Video & Blog Sharing Platform",
    subtitle: "Content Creation Ecosystem",
    industry: "Media & Editing",
    liveLink: null,
    shortDescription: "A modern video and blog sharing website allowing users to create, upload, and interact with multimedia content seamlessly.",
    role: "Frontend Developer",
    tech: ["React", "Vite", "Tailwind CSS"],
    description: `A fast and responsive video and blog sharing platform built with React and Vite. It provides an intuitive interface for content creators to publish articles and videos. 
    
The platform focuses heavily on high performance utilizing Vite's Hot Module Replacement (HMR) and strict ESLint rules to ensure code quality and seamless user experiences during content consumption.`,
    features: [
      "Multimedia Uploads: Support for seamless video and rich text blog publishing.",
      "Fast Performance: Next-generation frontend tooling with Vite for rapid load times.",
      "Responsive UI: Fully fluid interface for desktop and mobile reading.",
      "Interactive Feed: Users can browse, watch, and interact with the latest media content."
    ],
    architecture: [
       "Frontend Core: React (using Fast Refresh via SWC/Babel)",
       "Build Tool: Vite with Hot Module Replacement",
       "Styling: Utility-first CSS tailored for multimedia components"
    ],
    mainImage: "/Devprojects/Blogweb/Screenshot 2026-03-21 092827.png",
    gallery: [
      "/Devprojects/Blogweb/Screenshot 2026-02-21 132309.png",
      "/Devprojects/Blogweb/Screenshot 2026-03-21 092845.png",
      "/Devprojects/Blogweb/Screenshot 2026-03-21 092906.png",
      "/Devprojects/Blogweb/Screenshot 2026-03-21 092938.png",
      "/Devprojects/Blogweb/Screenshot 2026-03-21 093011.png",
      "/Devprojects/Blogweb/Screenshot 2026-03-21 093048.png",
      "/Devprojects/Blogweb/Screenshot 2026-03-21 093140.png",
      "/Devprojects/Blogweb/Screenshot 2026-03-21 093154.png",
      "/Devprojects/Blogweb/Screenshot 2026-03-21 093225.png",
      "/Devprojects/Blogweb/Screenshot 2026-03-21 093244.png"
    ],
    color: "bg-purple-50/50 text-purple-800",
    accent: "text-purple-600"
  },
  {
    id: "expencestracker",
    title: "Student Expense Tracker",
    subtitle: "Productivity & Finance Suite",
    industry: "Personal Finance",
    liveLink: null,
    shortDescription: "A university group project delivering a unified productivity suite. Features expense tracking, calendars, note-taking, and a custom-built unit converter.",
    role: "Developer",
    tech: ["React", "CSS", "Utility Libraries"],
    description: `An all-in-one productivity and personal finance application designed as a collaborative university project. The tool helps students manage their daily lives with multiple integrated modules.
    
As a key contributor, I specifically engineered the complex Unit Converter module, ensuring accurate real-time calculations alongside the platform's core expense tracking, calendar, and task management systems.`,
    features: [
      "Unit Converter: Custom module for rapid, accurate metric and currency conversions.",
      "Expense Tracking: Visual logging and monitoring of daily expenditures.",
      "Productivity Suite: Built-in Calendar, Todo list, and Notes management.",
      "Unified Dashboard: All modules accessible from a single, clean interface."
    ],
    architecture: [
       "Frontend: Component-based architecture with React",
       "Modularity: Independent productivity modules functioning concurrently",
       "Calculation Logic: Precision unit conversion algorithms"
    ],
    mainImage: "/Devprojects/Expences tracker/img/Home.png",
    gallery: [
      "/Devprojects/Expences tracker/img/Cal.png",
      "/Devprojects/Expences tracker/img/Calendar.png",
      "/Devprojects/Expences tracker/img/Calender2.png",
      "/Devprojects/Expences tracker/img/CurCon.png",
      "/Devprojects/Expences tracker/img/New note.png",
      "/Devprojects/Expences tracker/img/Note.png",
      "/Devprojects/Expences tracker/img/Todo.png",
      "/Devprojects/Expences tracker/img/WhatsApp Image 2024-02-15 at 23.00.48_78a46f66.jpg",
      "/Devprojects/Expences tracker/img/WhatsApp Image 2024-02-17 at 13.38.27_0777eeb1.jpg",
      "/Devprojects/Expences tracker/img/WhatsApp Image 2024-02-18 at 13.50.17_065e0d67.jpg"
    ],
    color: "bg-orange-50/50 text-orange-800",
    accent: "text-orange-600"
  },
  {
    id: "fitjamapp",
    title: "FitJam Mobile App",
    subtitle: "Cross-platform Fitness Companion",
    industry: "Health & Mobile",
    liveLink: null,
    shortDescription: "The mobile counterpart to the FitJam ecosystem. Delivers real-time workout tracking and trainer communication natively on user devices.",
    role: "Mobile Developer",
    tech: ["React Native", "TypeScript", "Firebase"],
    description: `The dedicated mobile application for the FitJam platform. Designed to provide fitness enthusiasts with on-the-go access to their training regimens.
    
The app extends the web platform's capabilities into a native mobile experience, allowing members to seamlessly record workout progress, view their trainer's feedback, and manage their health metrics directly from their smartphones.`,
    features: [
      "Member Dashboard: Native interface for quick daily overviews.",
      "Workout Tracking: On-the-go exercise logging and rep tracking.",
      "Cross-Platform: Compatible with both iOS and Android environments.",
      "Ecosystem Sync: Synchronizes seamlessly with the main FitJam backend."
    ],
    architecture: [
       "Mobile Framework: React Native with Expo",
       "State Management: React context for localized session states",
       "Backend Integration: Secure REST/GraphQL bridging to main database"
    ],
    mainImage: "/Devprojects/Fitjam App/img/main screans.png",
    gallery: [
      "/Devprojects/Fitjam App/img/Member Dashboard.png",
      "/Devprojects/Fitjam App/img/br.jpg",
      "/Devprojects/Fitjam App/img/fff.jpg",
      "/Devprojects/Fitjam App/img/fit.jpg",
      "/Devprojects/Fitjam App/img/fitce.jpg",
      "/Devprojects/Fitjam App/img/login.jpg",
      "/Devprojects/Fitjam App/img/mbdashboard.jpg",
      "/Devprojects/Fitjam App/img/mbse.jpg",
      "/Devprojects/Fitjam App/img/open (2).png",
      "/Devprojects/Fitjam App/img/plan.jpg",
      "/Devprojects/Fitjam App/img/po.jpg",
      "/Devprojects/Fitjam App/img/tr.jpg",
      "/Devprojects/Fitjam App/img/trd.jpg",
      "/Devprojects/Fitjam App/img/trm.jpg",
      "/Devprojects/Fitjam App/img/wh.jpg",
      "/Devprojects/Fitjam App/img/wokout.jpg"
    ],
    color: "bg-red-50/50 text-red-800",
    accent: "text-red-600"
  },
  {
    id: "petopia",
    title: "Petopia",
    subtitle: "Pet Services & Adoption Platform",
    industry: "Veterinary & Care",
    liveLink: null,
    shortDescription: "A comprehensive pet care platform facilitating pet adoption ads, veterinary bookings, and detailed breed information.",
    role: "Full-Stack Developer",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    description: `Petopia is a holistic digital platform dedicated to animal welfare and pet care services. It acts as a bridge between pet lovers and essential services.
    
The platform allows users to post adoption advertisements, browse detailed breed encyclopedias, and securely book appointments with veterinary clinics. It features a robust multi-step booking system and authenticated user dashboards.`,
    features: [
      "Veterinary Booking: Seamless appointment scheduling system with confirmations.",
      "Adoption Marketplace: Users can post and browse active pet adoption ads.",
      "Breed Encyclopedia: Detailed database of pet breeds and care requirements.",
      "User Accounts: Secure authentication for managing bookings and ads."
    ],
    architecture: [
       "Frontend: React-based Single Page Application (SPA)",
       "Backend: RESTful API built with Node.js and Express",
       "Database: MongoDB document storage for pets and appointments"
    ],
    mainImage: "/Devprojects/Petopia/homepage.png",
    gallery: [
      "/Devprojects/Petopia/Ad.png",
      "/Devprojects/Petopia/Appointment date.png",
      "/Devprojects/Petopia/Appontment.png",
      "/Devprojects/Petopia/Book Confirm.png",
      "/Devprojects/Petopia/Book Result.png",
      "/Devprojects/Petopia/Book.png",
      "/Devprojects/Petopia/Breed.png",
      "/Devprojects/Petopia/Petshop1.png",
      "/Devprojects/Petopia/Phone-home.png",
      "/Devprojects/Petopia/Post Ad.png",
      "/Devprojects/Petopia/Ps2.png",
      "/Devprojects/Petopia/log.png"
    ],
    color: "bg-teal-50/50 text-teal-800",
    accent: "text-teal-600"
  },
  {
    id: "carrental",
    title: "Car Rental System",
    subtitle: "Vehicle Management & Booking",
    industry: "Transportation",
    liveLink: null,
    shortDescription: "A comprehensive vehicle rental system with dynamic browsing, booking interfaces, and administrative management.",
    role: "Full-Stack Developer",
    tech: ["React", "CSS", "Node.js"],
    description: `A robust car rental application designed to streamline the vehicle booking process for both customers and administrators.

The system allows users to browse an extensive fleet of vehicles, check availability, and directly book rentals. From the administration side, managing returns, fleet statuses, and active orders is unified into a dedicated interface.`,
    features: [
      "Vehicle Browsing: Dynamic catalog of cars with filtering functionality.",
      "Booking Interface: Step-by-step reservation system with date selection.",
      "Admin Control: Unified dashboard for managing active and pending rentals.",
      "Responsive Layout: Fluid grid layouts to support desktop and mobile viewing."
    ],
    architecture: [
       "Frontend: React SPA with custom CSS styling",
       "State Management: Context API for managing cart and rental flow",
       "Data Structure: Relational mapping of vehicles, users, and orders"
    ],
    mainImage: "/Devprojects/Car rental system/img/Screenshot 2023-08-23 232701.png",
    gallery: [
      "/Devprojects/Car rental system/img/Screenshot 2023-08-23 232751.png",
      "/Devprojects/Car rental system/img/Screenshot 2023-08-23 232817.png",
      "/Devprojects/Car rental system/img/Screenshot 2023-08-23 232835.png",
      "/Devprojects/Car rental system/img/Screenshot 2023-08-23 232927.png",
      "/Devprojects/Car rental system/img/Screenshot 2023-08-23 233009.png",
      "/Devprojects/Car rental system/img/Screenshot 2023-08-23 233059.png",
      "/Devprojects/Car rental system/img/Screenshot 2023-08-23 233113.png",
      "/Devprojects/Car rental system/img/Screenshot 2023-08-23 233143.png",
      "/Devprojects/Car rental system/img/Screenshot 2023-08-23 233213.png",
      "/Devprojects/Car rental system/img/Screenshot 2023-08-23 233246.png",
      "/Devprojects/Car rental system/img/Screenshot 2023-08-23 233310.png"
    ],
    color: "bg-indigo-50/50 text-indigo-800",
    accent: "text-indigo-600"
  },
  {
    id: "hotelweb",
    title: "Luxury Hotel Portal",
    subtitle: "Hospitality & Booking Platform",
    industry: "Hospitality",
    liveLink: null,
    shortDescription: "An elegant promotional website for luxury accommodations featuring immersive galleries and service details.",
    role: "Frontend Developer",
    tech: ["HTML", "CSS", "JavaScript"],
    description: `A beautifully crafted landing and informational website for a premium hotel. Designed with aesthetic elegance to attract tourists and secure accommodations.
    
The frontend focuses on high-fidelity visual performance, offering users an immersive browsing experience through the hotel rooms, amenities, and local tourist attractions using fluid visual galleries.`,
    features: [
      "Immersive UI: High-quality imagery focusing on aesthetic appeal.",
      "Gallery Showcase: Organized visual presentation of room suites.",
      "Service Details: Comprehensive list of amenities and dining options.",
      "Responsive Viewing: Optimized for mobile, tablet, and widescreen reading."
    ],
    architecture: [
       "Frontend: Semantic HTML5 and modular CSS3",
       "Interactivity: Vanilla JavaScript for gallery logic and navigation",
       "Asset Optimization: Lazy loading techniques for high-res imagery"
    ],
    mainImage: "/Devprojects/hotel web/Images/home.png",
    gallery: [
      "/Devprojects/hotel web/Images/about.png",
      "/Devprojects/hotel web/Images/gallery.png"
    ],
    color: "bg-amber-50/50 text-amber-800",
    accent: "text-amber-600"
  }
];

export default function DevelopingPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <header className="mb-24 text-center max-w-3xl mx-auto mt-10">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-6">
            Development Portfolio
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            In-depth engineering case studies showcasing scalable architectures, robust security, and seamless user experiences.
          </p>
        </header>

        <div className="flex flex-col gap-32">
          {projects.map((project, index) => (
            <ProjectListItem key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectListItem({ project, index }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="flex flex-col gap-8 w-full border-b border-gray-100 pb-20 last:border-0 last:pb-0">
      {/* Top Preview Section */}
      <div className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-20 items-center`}>
        
        {/* Info Side */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center">
          <div className="mb-6">
            <span className={`inline-flex px-3 py-1 rounded-md ${project.color} text-sm font-semibold uppercase tracking-widest mb-4`}>
              {project.industry}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 leading-tight">{project.title}</h2>
            <h3 className="text-xl text-gray-500 font-medium">{project.subtitle}</h3>
          </div>

          <p className="text-gray-600 mb-8 leading-relaxed text-lg">
            {project.shortDescription}
          </p>

          <div className="flex flex-wrap gap-2 mb-10">
            {project.tech.map((t, idx) => (
              <span key={idx} className="px-3 py-1.5 rounded-md bg-gray-100 text-gray-700 text-sm font-medium">
                {t}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-auto">
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gray-900 text-white font-semibold hover:bg-gray-800 transition-colors"
            >
              {isExpanded ? "Hide Case Study" : "View Case Study"}
              {isExpanded ? <FiChevronUp /> : <FiChevronDown />}
            </button>

            {project.liveLink && (
              <a 
                href={project.liveLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gray-100 text-gray-700 font-semibold hover:bg-gray-200 transition-colors"
              >
                View Live <FiExternalLink />
              </a>
            )}
          </div>
        </div>

        {/* Hero Image Side */}
        <div className="w-full lg:w-1/2 flex items-center justify-center">
          <div 
            onClick={() => setSelectedImage(project.mainImage)}
            className="w-full relative aspect-[4/3] rounded-lg overflow-hidden bg-gray-50 group cursor-pointer hover:bg-gray-100 transition-colors"
          >
            <div className="absolute inset-0 flex items-center justify-center bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity z-10">
               <span className="flex items-center gap-2 bg-white text-gray-900 px-4 py-2 rounded-lg font-medium shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform">
                 <FiZoomIn /> Click to view full
               </span>
            </div>
            <img 
              src={project.mainImage} 
              alt={project.title} 
              className="w-full h-full object-contain p-4 transition-transform duration-700 group-hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>

      {/* Expanded Details Section */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="bg-gray-50/50 p-8 rounded-2xl flex flex-col gap-16 border border-gray-100 mt-6">
              
              {/* Context & Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
                <div>
                  <h4 className="text-2xl font-extrabold text-gray-900 mb-6">Overview & Strategy</h4>
                  <div className="prose prose-gray max-w-none text-gray-600 leading-loose whitespace-pre-line text-lg">
                    {project.description}
                  </div>
                </div>

                <div className="space-y-12">
                  <div>
                    <h4 className="text-xl font-extrabold text-gray-900 mb-6">Core Features</h4>
                    <ul className="space-y-4">
                      {project.features.map((feature, idx) => (
                        <li key={idx} className="flex flex-start gap-4">
                          <FiCheckCircle className={`w-6 h-6 flex-shrink-0 mt-0.5 ${project.accent}`} />
                          <span className="text-gray-700 font-medium leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-extrabold text-gray-900 mb-6">Architecture Highlights</h4>
                    <ul className="space-y-4">
                      {project.architecture.map((arch, idx) => (
                        <li key={idx} className="flex flex-start gap-4">
                          <div className={`w-2 h-2 rounded-full mt-2.5 flex-shrink-0 bg-gray-400`} />
                          <span className="text-gray-700 font-medium leading-relaxed">{arch}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Extended Gallery */}
              <div>
                <h4 className="text-2xl font-extrabold text-gray-900 mb-8 pb-4 border-b border-gray-200">Interface Gallery</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {project.gallery.map((img, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => setSelectedImage(img)}
                      className="rounded-lg overflow-hidden bg-white border border-gray-200 aspect-video group cursor-pointer hover:shadow-md transition-shadow relative"
                    >
                      <div className="absolute inset-0 flex items-center justify-center bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                        <div className="bg-white p-2 rounded-full shadow-lg transform scale-75 group-hover:scale-100 transition-transform">
                           <FiZoomIn className="text-gray-900 w-5 h-5" />
                        </div>
                      </div>
                      <img 
                        src={img} 
                        alt={`${project.title} gallery ${idx + 1}`} 
                        className="w-full h-full object-contain p-2"
                      />
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Image Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-md cursor-zoom-out"
          >
            <motion.img 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={selectedImage} 
              className="w-full h-full object-contain rounded-lg shadow-2xl" 
              alt="Full screen preview" 
              onClick={(e) => e.stopPropagation()}
            />
            
            <button 
              onClick={() => setSelectedImage(null)} 
              className="absolute top-6 right-6 text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors backdrop-blur-sm shadow-xl"
              aria-label="Close fullscreen"
            >
               <FiX className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}