"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown, FiChevronUp, FiCheckCircle, FiX, FiZoomIn } from "react-icons/fi";

const projects = [
  {
    id: "museumapp",
    title: "Museum Discovery App",
    subtitle: "Cultural Exploration UI/UX",
    industry: "Art & Culture",
    shortDescription: "A sophisticated mobile application concept designed to guide users through art movements, collections, and museum tours with intuitive navigation.",
    role: "Lead UI/UX Designer",
    tech: ["Figma", "Adobe Illustrator", "Prototyping"],
    description: `Designed to bridge the gap between classical art and modern digital audiences. The Museum Discovery App focuses on creating an immersive, elegant browsing experience heavily reliant on high-quality visual hierarchies and accessible typography.
    
The user flow was carefully mapped to guide visitors from the 'Welcome Page' through specific 'Art Movements' and 'Collections', ensuring that the filtering mechanisms are both aesthetically pleasing and highly functional for diverse age groups.`,
    features: [
      "Visual Hierarchy: Deep contrast between artwork imagery and minimalist white-space framing.",
      "Tour Navigation: Step-by-step UI flows for navigating physical museum maps digitally.",
      "Interactive Prototyping: Fully mapped out user journeys from 'Sign Up' to 'Visits' tracking.",
      "Component Library: Consistent, reusable card UI for displaying artist and collection data."
    ],
    architecture: [
       "Design Tool: Figma (Auto-layout, Variants, Interactive Components)",
       "Typography Strategy: Serif headers for classical feel, Sans-serif body for readability",
       "Color Palette: Muted neutral tones allowing the artwork's colors to become the focal point"
    ],
    mainImage: "/DesigninUi/museum app/Home.png",
    gallery: [
      "/DesigninUi/museum app/Account.png",
      "/DesigninUi/museum app/Art Page Light.png",
      "/DesigninUi/museum app/Arts Movements.png",
      "/DesigninUi/museum app/Collection.png",
      "/DesigninUi/museum app/Filter.png",
      "/DesigninUi/museum app/Menu.png",
      "/DesigninUi/museum app/Mpa tour.png",
      "/DesigninUi/museum app/Sign up.png",
      "/DesigninUi/museum app/Visits.png",
      "/DesigninUi/museum app/Wellcome Page.png",
      "/DesigninUi/museum app/work1.png"
    ],
    color: "bg-stone-50 text-stone-800",
    accent: "text-stone-600"
  },
  {
    id: "techshopui",
    title: "TechShop Dashboard",
    subtitle: "E-Commerce Interface Architecture",
    industry: "E-Commerce",
    shortDescription: "High-fidelity mockups for a premium tech marketplace. Emphasizes clean product showcasing and frictionless checkout workflows.",
    role: "UI/UX Designer",
    tech: ["Figma", "Wireframing", "User Research"],
    description: `The UI foundation for the TechShop AV-Marketplace. This design sprint focused entirely on maximizing conversion rates by reducing cognitive load during the shopping experience.

By utilizing ultra-crisp grids and expansive white space, the products themselves dictate the visual balance. The dashboards are designed to give users immediate feedback on cart status and detailed technical specifications without overwhelming them.`,
    features: [
      "Product Grids: Symmetrical, airy grid layouts that highlight high-res technology imagery.",
      "Checkout Flow: A frictionless, multi-step progress indicator designed to reduce cart abandonment.",
      "Dashboard Analytics: Clean, readable data visualization for user account and order tracking.",
      "Micro-interactions: Hover states and active state mockups intended for smooth developer handoff."
    ],
    architecture: [
       "Design Workflow: Low-fidelity wireframes evolved into complete High-Fidelity prototypes",
       "Grid System: Strict 12-column responsive layout for precise developer scaling",
       "Accessibility: High contrast CTA buttons driving the primary user paths"
    ],
    mainImage: "/DesigninUi/Techshop/work2 2.png",
    gallery: [
      "/DesigninUi/Techshop/MacBook Pro 16_ - 2.png",
      "/DesigninUi/Techshop/work2 - Copy (2) 1.png",
      "/DesigninUi/Techshop/work2 3.png",
      "/DesigninUi/Techshop/work24 1.png",
      "/DesigninUi/Techshop/work25 1.png"
    ],
    color: "bg-slate-50 text-slate-800",
    accent: "text-slate-600"
  },
  {
    id: "dentalweb",
    title: "Dental Clinic Web Portal",
    subtitle: "Healthcare Service Interface",
    industry: "Healthcare",
    shortDescription: "A calming, trust-inspiring website design for a dental practice. Focuses on easy appointment scheduling and clear service communication.",
    role: "Web Designer",
    tech: ["Adobe XD", "Figma", "Brand Identity"],
    description: `Healthcare interfaces require a delicate balance of professionalism, cleanliness, and approachability. The DentalWeb project was designed to immediately establish trust while funneling new patients into the booking system seamlessly.

Using a palette of soft medical blues and absolute white, the interface feels sterile yet welcoming. The hero section is optimized to immediately answer the patient's primary needs: exact services offered and immediate contact pathways.`,
    features: [
      "Trust Architecture: Prominent placement of testimonials, certifications, and doctor profiles.",
      "Booking Funnel: Simplified, highly visible 'Book Appointment' call-to-actions on every viewport.",
      "Service Cards: Expanding informational cards explaining complex dental procedures simply.",
      "Mobile Optimization: Thumb-friendly navigation perfectly scaled for mobile phone usage."
    ],
    architecture: [
       "Color Psychology: Clinical blues and teals associated with hygiene and calm",
       "Typeface: Modern, rounded sans-serif to reduce anxiety and appear friendly",
       "Imagery: High-key, bright photography integration"
    ],
    mainImage: "/DesigninUi/DentalWeb/Home (1).png",
    gallery: [
      "/DesigninUi/DentalWeb/Desktop - 1.png",
      "/DesigninUi/DentalWeb/Desktop - 2.png",
      "/DesigninUi/DentalWeb/WhatsApp Image 2024-12-18 at 14.52.34_261509da.jpg",
      "/DesigninUi/DentalWeb/WhatsApp Image 2024-12-18 at 14.52.35_242fb235.jpg",
      "/DesigninUi/DentalWeb/WhatsApp Image 2024-12-18 at 14.52.36_0fdacd99.jpg",
      "/DesigninUi/DentalWeb/WhatsApp Image 2024-12-18 at 14.52.37_44a4262b.jpg"
    ],
    color: "bg-cyan-50 text-cyan-800",
    accent: "text-cyan-600"
  },
  {
    id: "fooddeliv",
    title: "Food Delivery App",
    subtitle: "On-demand Mobile Interface",
    industry: "Food & Beverage",
    shortDescription: "A vibrant, appetite-inducing mobile application design for on-demand food delivery, featuring live tracking concepts and category browsing.",
    role: "Mobile UI Designer",
    tech: ["Figma", "Mobile UI Patterns", "Iconography"],
    description: `Designed for rapid consumption. This food delivery application relies heavily on visual stimuli—incorporating bold, warm colors known to stimulate appetite and drive impulsive purchasing decisions.

The application’s core flow was structured to minimize the clicks required from opening the app to confirming an order. Features like robust category sliders, visual menus, and clear checkout buttons define the user experience.`,
    features: [
      "Visual Menus: Large, edge-to-edge product imagery that takes center stage.",
      "Fast Filtering: Horizontal scrolling category pills for rapid diet/cuisine selection.",
      "Cart Drawer: A persistent bottom-sheet cart summary ensuring users never lose track of their order.",
      "Dynamic Status: Mockups for live order tracking and delivery partner communication."
    ],
    architecture: [
       "Design Philosophy: 'Fat-finger' friendly touch targets for fast-paced mobile usage",
       "Color Strategy: Warm reds and oranges to promote urgency and appetite",
       "Typography: Bold, punchy headers for instant readability outdoors"
    ],
    mainImage: "/DesigninUi/Food deliver app/Group 1.png",
    gallery: [
      "/DesigninUi/Food deliver app/13 Pro - 1.png",
      "/DesigninUi/Food deliver app/13 Pro - 3.png",
      "/DesigninUi/Food deliver app/13 Pro - 4.png"
    ],
    color: "bg-orange-50 text-orange-800",
    accent: "text-orange-600"
  },
  {
    id: "eventbook",
    title: "EventBook Dashboard",
    subtitle: "Event Management Console",
    industry: "Entertainment",
    shortDescription: "A complex data dashboard conceptualized for event organizers to manage tickets, track live analytics, and browse upcoming venues.",
    role: "Dashboard UX Designer",
    tech: ["Figma", "Data Visualization", "Component Systems"],
    description: `Data-heavy interfaces require extreme organizational rigor. The EventBook dashboard was wireframed and designed to present massive amounts of ticket sales, attendance metrics, and event schedules without creating cognitive overload.

By utilizing a side-navigation layout and distinct widget-based analytics cards, the design provides organizers with immediate, easily digestible insights into their event's performance.`,
    features: [
      "Analytics Widgets: Clean, readable data visualization charts for ticket sales and revenue.",
      "Event Cards: Detailed snapshot cards showing venue limits, dates, and active status.",
      "Global Navigation: Persistent sidebar for rapid context switching between tracking and creation.",
      "Data Tables: Highly organized tabular data design with sorting and filtering actions."
    ],
    architecture: [
       "Component Architecture: A strict Master Component system for data cards to ensure absolute consistency",
       "Spacing System: 8pt grid system applied rigorously to manage dense information safely",
       "Color System: Neutral grays with vibrant semantic colors (Green/Red) for status tracking"
    ],
    mainImage: "/DesigninUi/Eventbook/Dashboard Overview.png",
    gallery: [
      "/DesigninUi/Eventbook/Analytics.png",
      "/DesigninUi/Eventbook/Browse 1.png",
      "/DesigninUi/Eventbook/Event 1.png"
    ],
    color: "bg-indigo-50 text-indigo-800",
    accent: "text-indigo-600"
  },
  {
    id: "landlk",
    title: "LandLK App",
    subtitle: "Real Estate Property Finder",
    industry: "Real Estate",
    shortDescription: "A premium mobile interface for discovering, evaluating, and purchasing high-value land and real estate properties.",
    role: "Mobile UX/UI Designer",
    tech: ["Figma", "User Flows", "Prototyping"],
    description: `Real estate applications require a premium, highly trustworthy aesthetic. LandLK was designed to reflect high-value market standards, providing prospective buyers with crystal-clear imagery and robust property data.

The user journey revolves around a powerful map-integrated search system, followed by deeply detailed property profile pages that display dimensions, legal status, and direct agent contact links seamlessly.`,
    features: [
      "Map Integration UI: Clean floating search bars atop interactive map elements.",
      "Property Profiles: Expansive image carousels with sticky bottom-bar action buttons (Contact/Buy).",
      "Saved Searches: Intuitive bookmarking and comparison interfaces for users.",
      "Fluid Onboarding: A visually engaging sign-up funnel establishing platform trust instantly."
    ],
    architecture: [
       "Layout Strategy: Edge-to-edge imagery to immerse the buyer",
       "Information Architecture: Layered data presentation (price first, technical details hidden behind tabs)",
       "Interactive Elements: Smooth bottom-sheet mockups for filters and deep options"
    ],
    mainImage: "/DesigninUi/Landlk App/work2.png",
    gallery: [
      "/DesigninUi/Landlk App/2 1.png",
      "/DesigninUi/Landlk App/4 1.png",
      "/DesigninUi/Landlk App/c.png",
      "/DesigninUi/Landlk App/d.png",
      "/DesigninUi/Landlk App/iPhone 13 Pro (1).png",
      "/DesigninUi/Landlk App/iPhone 13.png",
      "/DesigninUi/Landlk App/mocup1.png"
    ],
    color: "bg-emerald-50 text-emerald-800",
    accent: "text-emerald-600"
  },
  {
    id: "tradingdash",
    title: "Trading Analytics Dashboard",
    subtitle: "Financial Data Visualization",
    industry: "Finance & Fintech",
    shortDescription: "An ultra-dense, dark-mode specialized financial interface designed for high-frequency trading and market analysis.",
    role: "UI/UX Designer",
    tech: ["Figma", "Fintech Design Patterns"],
    description: `Fintech interfaces, particularly trading dashboards, are perhaps the most complex UI challenges. This design required balancing an immense amount of live market data, charts, and transaction executing modules on a single screen.

A deeply researched dark-mode palette was employed to reduce eye strain for traders monitoring screens for hours, with highly saturated neon greens and reds indicating critical market movements instantaneously.`,
    features: [
      "Advanced Charting UI: Mockups featuring candlestick tracking, volume bars, and overlay tools.",
      "Order Books: High-density, mono-spaced tabular data streams for bids and asks.",
      "Asset Portfolio: Clean visual breakdowns of user holdings and profit margins.",
      "Dark Mode Precision: High-contrast typography optimized specifically against deep dark backgrounds."
    ],
    architecture: [
       "Color Theme: True dark mode (#000000 to #1A1A1A) to make neon data points 'pop'",
       "Typography: Monospaced numerical fonts to prevent shifting digits during live updates",
       "Grid Density: Ultra-compact spacing protocols completely unique from consumer apps"
    ],
    mainImage: "/DesigninUi/trading dashboard/work4.png",
    gallery: [
      "/DesigninUi/trading dashboard/work4.png"
    ],
    color: "bg-gray-50 text-gray-800",
    accent: "text-gray-600"
  },
  {
    id: "petopiaui",
    title: "Petopia UX Conception",
    subtitle: "Adoption & Booking Interface",
    industry: "Veterinary & Care",
    shortDescription: "The absolute design foundation for the Petopia platform, mapping out the multi-step veterinary booking process and adoption feed.",
    role: "Lead UI Designer",
    tech: ["Adobe XD", "Figma", "Journey Mapping"],
    description: `Before the Petopia platform was developed, it required a bulletproof user experience strategy. Ensuring that pet owners could easily navigate between buying supplies, browsing adoptions, and booking clinical appointments was paramount.

This UI conception outlines the strict categorization techniques used to prevent user confusion. Friendly, rounded UI components and playful iconography were utilized to enforce the brand's caring identity.`,
    features: [
      "Categorized Feeds: Distinct visual separation between Shopping, Adopting, and Medical services.",
      "Multi-step Booking: A wizard-style UI workflow breaking down complex medical appointments into 3 easy taps.",
      "Pet Profiles: Card-based interfaces displaying breed, age, and health history cleanly.",
      "Iconography System: A custom-curated set of recognizable icons to aid rapid navigation."
    ],
    architecture: [
       "Shape Language: Soft, rounded corners on buttons and cards to psychologically imply safety and care",
       "Navigation: Sticky bottom tab-bars for overarching mobile context retention",
       "Brand Execution: Consistent playful accent colors applied strictly to interactive elements"
    ],
    mainImage: "/DesigninUi/Petopia/homepage.png",
    gallery: [
      "/DesigninUi/Petopia/Ad.png",
      "/DesigninUi/Petopia/Appointment date.png",
      "/DesigninUi/Petopia/Appontment.png",
      "/DesigninUi/Petopia/Book.png",
      "/DesigninUi/Petopia/Breed.png",
      "/DesigninUi/Petopia/Petshop1.png",
      "/DesigninUi/Petopia/Post Ad.png",
      "/DesigninUi/Petopia/log.png"
    ],
    color: "bg-teal-50 text-teal-800",
    accent: "text-teal-600"
  },
  {
    id: "carbranddash",
    title: "Car Brand Dashboard",
    subtitle: "Automotive Management UI",
    industry: "Automotive",
    shortDescription: "A sleek, specialized tracking dashboard for monitoring vehicle telemetrics, brand fleet statuses, and maintenance schedules.",
    role: "Interface Designer",
    tech: ["Figma", "Prototyping"],
    description: `Automotive telemetrics require presenting complex hardware data in an easily digestible software format. This dashboard concept was designed to monitor vehicle status in real-time.

With a focus on sleek, mechanical aesthetics, the UI utilizes metallic grays and sophisticated layouts to display critical metrics like fuel levels, engine health, and fleet tracking on a global map.`,
    features: [
      "Telemetric Dials: Custom UI components representing speed, health, and fuel as circular data charts.",
      "Fleet Map Overview: A main stage module tracking real-time geographical coordinates.",
      "Alert System: A prioritized notification center for critical maintenance warnings.",
      "Vehicle Selectors: A clean, image-heavy carousel for swapping between fleet vehicles instantly."
    ],
    architecture: [
       "Visual Style: 'Skeuomorphic-lite' incorporating subtle gradients that mimic automotive dashboards",
       "Layout: Centralized focal points forcing the user's eye to the most critical vehicle metric first",
       "Feedback loops: High contrast alert banners"
    ],
    mainImage: "/DesigninUi/Car brand dashboard/work3.png",
    gallery: [
      "/DesigninUi/Car brand dashboard/work3.png"
    ],
    color: "bg-zinc-50 text-zinc-800",
    accent: "text-zinc-600"
  },
  {
    id: "saloonapp",
    title: "Saloon Appointment App",
    subtitle: "Beauty Services Booking UI",
    industry: "Beauty & Lifestyle",
    shortDescription: "A gorgeous, image-forward application interface allowing clients to browse stylists, view portfolios, and book salon timeslots.",
    role: "Mobile UI Designer",
    tech: ["Figma", "Mobile UI Patterns"],
    description: `In the beauty industry, aesthetics are product. This application was designed as a highly visual, emotionally engaging platform that puts stylist portfolios front and center.

The booking process is entirely reimagined—instead of dry calendars, users select timeslots based on visual representations of available styling chairs, coupled dynamically with the profiles of available professionals.`,
    features: [
      "Stylist Portfolios: Instagram-style grid layouts for endless visual browsing of past haircuts and styles.",
      "Visual Booking: A highly tactile calendar and timeframe selector using oversized, thumb-friendly buttons.",
      "Service Menus: Elegant, restaurant-style listing of treatments and pricing.",
      "Store Discovery: Map and rating integrations for finding highly acclaimed nearby saloons."
    ],
    architecture: [
       "Typography: Elegant, high-contrast Serif headers combined with minimalist Sans-Serif data points",
       "Color Palette: Soft creams, blushes, and deep blacks representing high-end luxury",
       "Interactions: Focus on horizontal swiping carousels to maintain vertical scroll depth"
    ],
    mainImage: "/DesigninUi/SaloonAppontment/img/Store.png",
    gallery: [
      "/DesigninUi/SaloonAppontment/img/Appointment.png",
      "/DesigninUi/SaloonAppontment/img/Sign up.png",
      "/DesigninUi/SaloonAppontment/img/sad.png"
    ],
    color: "bg-pink-50 text-pink-800",
    accent: "text-pink-600"
  },
  {
    id: "textilehome",
    title: "Textile E-Commerce Homepage",
    subtitle: "Fashion Web Design Concept",
    industry: "Fashion & Retail",
    shortDescription: "A masterclass in visual merchandising. A high-fidelity conceptual homepage pushing the boundaries of modern fashion e-commerce.",
    role: "Web Layout Designer",
    tech: ["Figma", "Web Layouts"],
    description: `Fashion e-commerce requires breaking away from standard rigid grids. This concept explores asymmetrical layouts, overlapping typography, and aggressive whitespace to create a magazine-editorial feel on the web.

The primary directive is keeping the user visually engaged through unexpected but highly readable structural flows, drawing the eye naturally to 'Shop Now' triggers embedded within editorial-quality photography.`,
    features: [
      "Editorial Layouts: Asymmetrical grids that mimic high-end fashion magazines.",
      "Hover Capabilities: Planned interactions where hovering reveals alternate garment angles instantly.",
      "Mega Menus: Expansive, image-supported dropdown navigations for complex clothing categories.",
      "Brand Storytelling: Interwoven textual blocks that sell the brand's lifestyle alongside the product."
    ],
    architecture: [
       "Breakpoints: Highly specialized adaptations required for maintaining asymmetrical balance on mobile screens",
       "Typographic Scale: Extreme variance perfectly balanced—massive hero text paired with minute, tracked-out captions",
       "Asset Rules: Strict requirements for background-removed photography to allow CSS overlapping"
    ],
    mainImage: "/DesigninUi/Textile homepage/MacBook Pro 14_ - 5.png",
    gallery: [
      "/DesigninUi/Textile homepage/MacBook Pro 14_ - 5.png"
    ],
    color: "bg-stone-50 text-stone-800",
    accent: "text-stone-600"
  },
  {
    id: "hotelconcept",
    title: "Luxury Hotel Web Concept",
    subtitle: "Immersive Hospitality UI",
    industry: "Hospitality",
    shortDescription: "A breathtaking full-page UI design aimed at selling the emotional experience of a luxury stay through immense visual real estate.",
    role: "Web Designer",
    tech: ["Adobe XD", "Figma"],
    description: `Booking an expensive hotel is an emotional purchase driven by visual desire. This interface completely strips away standard navigation bars in favor of full-viewport, panoramic video and image backgrounds.

The design relies on a transparent, overlaid component system. Content boxes have deep background blurs (glassmorphism), allowing the stunning facility photography to remain visible at all times, making the interface feel indistinguishable from the physical location itself.`,
    features: [
      "Glassmorphism UI: Frosted glass panel treatments to ensure text readability against complex backgrounds.",
      "Date Selection Bar: A persistent, horizontal booking widget always available regardless of scroll position.",
      "Room Showcases: Expanding accordion or slide-in overlays that detail suite amenities instantly.",
      "Ambient Navigation: Menus that fade out during scroll to maximize visual immersion."
    ],
    architecture: [
       "Layering System: Heavy reliance on z-index planning and CSS backdrop-filters",
       "Color Application: Almost exclusively white components depending solely on shadows/blurs to separate from photos",
       "Micro-interactions: Subtle parallax effects mapped out for developer implementation"
    ],
    mainImage: "/DesigninUi/Hotel/Prf2.png",
    gallery: [
      "/DesigninUi/Hotel/bOARD.png"
    ],
    color: "bg-blue-50 text-blue-800",
    accent: "text-blue-600"
  }
];

export default function DesignPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <header className="mb-24 text-center max-w-3xl mx-auto mt-10">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-6">
            UI/UX Design Portfolio
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Showcasing high-fidelity interface designs, complex user flows, and aesthetic problem-solving across diverse digital industries. 
          </p>
        </header>

        <div className="flex flex-col gap-32">
          {projects.map((project, index) => (
            <DesignListItem key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

function DesignListItem({ project, index }) {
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
              <span key={idx} className="px-3 py-1.5 rounded-md bg-gray-100 text-gray-700 text-sm font-medium border border-gray-200">
                {t}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-auto">
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gray-900 text-white font-semibold hover:bg-gray-800 transition-colors"
            >
              {isExpanded ? "Hide UX Overview" : "Explore UX Case Study"}
              {isExpanded ? <FiChevronUp /> : <FiChevronDown />}
            </button>
          </div>
        </div>

        {/* Hero Image Side */}
        <div className="w-full lg:w-1/2 flex items-center justify-center">
          <div 
            onClick={() => setSelectedImage(project.mainImage)}
            className="w-full relative aspect-[4/3] rounded-lg overflow-hidden bg-gray-50 group cursor-pointer hover:bg-gray-100 transition-colors shadow-sm border border-gray-100"
          >
            <div className="absolute inset-0 flex items-center justify-center bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity z-10">
               <span className="flex items-center gap-2 bg-white text-gray-900 px-4 py-2 rounded-lg font-medium shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform">
                 <FiZoomIn /> Expand Design View
               </span>
            </div>
            <img 
              src={project.mainImage} 
              alt={project.title} 
              className="w-full h-full object-contain p-2 transition-transform duration-700 group-hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>

      {/* Expanded UX Details Section */}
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
                  <h4 className="text-2xl font-extrabold text-gray-900 mb-6">Design Strategy & Research</h4>
                  <div className="prose prose-gray max-w-none text-gray-600 leading-loose whitespace-pre-line text-lg">
                    {project.description}
                  </div>
                </div>

                <div className="space-y-12">
                  <div>
                    <h4 className="text-xl font-extrabold text-gray-900 mb-6">User Flow & Interfaces</h4>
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
                    <h4 className="text-xl font-extrabold text-gray-900 mb-6">Visual Architecture</h4>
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
              {project.gallery && project.gallery.length > 0 && (
                <div>
                  <h4 className="text-2xl font-extrabold text-gray-900 mb-8 pb-4 border-b border-gray-200">Full Design Gallery</h4>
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
              )}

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
              alt="Full screen design preview" 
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
