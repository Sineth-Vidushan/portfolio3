"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { FaGraduationCap, FaCertificate, FaMapMarkerAlt, FaExternalLinkAlt } from "react-icons/fa";

export default function AboutPage() {
    const containerRef = useRef(null);
    const [isMobile, setIsMobile] = useState(false);
    
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    // Parallax effects
    const titleY = useTransform(
        scrollYProgress,
        [0, 1],
        ["0%", isMobile ? "10%" : "20%"]
    );

    const contentY = useTransform(scrollYProgress, [0, 1], ["0%", isMobile ? "10%" : "20%"]);
    const photoY = useTransform(scrollYProgress, [0, 1], ["0%", isMobile ? "8%" : "15%"]);

    // Education items with expandable state
    const [expandedCard, setExpandedCard] = useState(null);

    const educationItems = [
        {
            id: 1,
            institution: "NSBM Green University",
            period: "11/2022 - 12/2025",
            degree: "BSc (Hons) Computer Science",
            affiliation: "(Plymouth University – United Kingdom)",
            logo: "/logos/nsbm.png",
            certificateLink: "https://drive.google.com/drive/folders/1ZotVufai0UcdCXadiog_iwPG-9ApFwCI?usp=sharing",
            modules: [
                "Advanced Programming Concepts",
                "Data Structures & Algorithms",
                "Database Systems",
                "Web Development",
                "Software Engineering",
                "Machine Learning",
                "Cloud Computing",
                "Mobile App Development"
            ],
            color: "from-blue-500/20 to-cyan-500/20",
            border: "border-blue-200/30",
            icon: <FaGraduationCap className="w-6 h-6" />
        },
        {
            id: 2,
            institution: "FSD Academy",
            period: "2023",
            degree: "Certified Android Developer",
            logo: "/logos/fsd.png",
            certificateLink: "https://drive.google.com/file/d/196sSKKXexHaWy3TtUdClJ-nVvpdOQ0oy/view?usp=sharing",
            modules: [
                "Java Programming",
                "Android SDK & Architecture",
                "Material Design Guidelines",
                "Flutter Framework",
                "Firebase Services",
                "UI/UX Best Practices"
            ],
            color: "from-purple-500/20 to-pink-500/20",
            border: "border-purple-200/30",
            icon: <FaCertificate className="w-6 h-6" />
        },
        {
            id: 3,
            institution: "ESoft Metro College",
            period: "2019",
            degree: "Pearson Assured Diploma in IT & English",
            logo: "/logos/esoft.png",
            certificateLink: "https://drive.google.com/file/d/1r7VGoN8P4ywEoV9mC79MXWo4hIMe1YJF/view?usp=drive_link",
            modules: [
                "Fundamentals of IT",
                "Programming Basics",
                "Networking Essentials",
                "English Communication",
                "Web Technologies",
                "Database Fundamentals"
            ],
            color: "from-emerald-500/20 to-teal-500/20",
            border: "border-emerald-200/30",
            icon: <FaCertificate className="w-6 h-6" />
        },
        {
            id: 4,
            institution: "LinkedIn Learning",
            period: "2022 - 2025",
            degree: "Professional Skills Development",
            logo: "/logos/in.jpg",
            certificateLink: "https://www.linkedin.com/in/sineth-vidushan-772794255/details/certifications/",
            modules: [
                "Interactive Animations with CSS and JavaScript",
                "Learning Node.js",
                "UX Foundations: Style Guides and Design Systems",
                "UX Foundations: Multidevice Design",
                "Web Programming Foundations",
            ],
            color: "from-blue-500/20 to-cyan-500/20",
            border: "border-blue-200/30",
            icon: <FaCertificate className="w-6 h-6" />
        }
    ];

    const educationLogos = [
        {
            id: 1,
            name: "NSBM",
            logo: "/logos/nsbm.png",
            description: "BSc Computer Science",
            color: "from-blue-500/20 to-cyan-500/20",
            border: "border-blue-200/30"
        },
        {
            id: 2,
            name: "Plymouth University",
            logo: "/logos/ply.png",
            description: "UK Partnership",
            color: "from-purple-500/20 to-pink-500/20",
            border: "border-purple-200/30"
        },
        {
            id: 3,
            name: "FSD Academy",
            logo: "/logos/fsd.png",
            description: "Android Development",
            color: "from-emerald-500/20 to-teal-500/20",
            border: "border-emerald-200/30"
        },
        {
            id: 4,
            name: "ESoft",
            logo: "/logos/esoft1.png",
            description: "Diploma in IT",
            color: "from-amber-500/20 to-orange-500/20",
            border: "border-amber-200/30"
        },
        {
            id: 6,
            name: "LinkedIn Learning",
            logo: "/logos/in.jpg",
            description: "Professional Skills",
            color: "from-blue-500/20 to-cyan-500/20",
            border: "border-blue-200/30"
        }
    ];

    return (
        <section
            ref={containerRef}
            className="relative min-h-screen bg-black overflow-hidden"
        >
            {/* Animated background */}
            <div className="absolute inset-0">
                <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black" />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:60px_60px]" />
            </div>

            {/* Floating shapes */}
            <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-gradient-to-r from-blue-500/5 to-cyan-500/5 blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-gradient-to-r from-purple-500/5 to-pink-500/5 blur-3xl" />

            <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
                {/* Title Section with Parallax */}
                <motion.div
                    style={{ y: titleY }}
                    className="max-w-6xl mx-auto mb-12 md:mb-24"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex items-center gap-3 mb-6"
                    >
                        <div className="w-12 h-px bg-gradient-to-r from-white to-transparent" />
                        <span className="text-sm text-gray-400 tracking-widest font-light">
                            PROFESSIONAL PROFILE
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight mb-6"
                    >
                        <span className="text-white">About</span>
                        <span className="block text-transparent bg-gradient-to-r from-white via-gray-300 to-gray-400 bg-clip-text">
                            Me
                        </span>
                    </motion.h1>
                </motion.div>

                {/* Main Content Grid */}
                <motion.div
                    style={{ y: contentY }}
                    className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
                >
                    {/* Left Column: Personal Info & Bio */}
                    <div className="space-y-6 md:space-y-8">
                        {/* Personal Details Card - WITH BACKDROP BLUR */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="p-6 md:p-8 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10"
                        >
                            <h3 className="text-xl font-medium text-white mb-6">Personal Details</h3>

                            <div className="space-y-6">
                                {/* Full Name */}
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center backdrop-blur-sm">
                                        <span className="text-lg">👤</span>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-400 mb-1">Full Name</p>
                                        <p className="text-lg text-white font-medium">
                                            S.P. Sineth Vidushan Subasinghe
                                        </p>
                                    </div>
                                </div>

                                {/* Location */}
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center backdrop-blur-sm">
                                        <FaMapMarkerAlt className="w-5 h-5 text-emerald-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-400 mb-1">Location</p>
                                        <p className="text-lg text-white font-medium">
                                            Veyangoda, Gampaha, Sri Lanka
                                        </p>
                                        <div className="flex items-center gap-2 mt-2">
                                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                            <span className="text-sm text-gray-400">UTC +5:30</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Status */}
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center backdrop-blur-sm">
                                        <span className="text-lg">🚀</span>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-400 mb-1">Status</p>
                                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full backdrop-blur-sm bg-emerald-500/10 border border-emerald-500/20">
                                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                            <span className="text-sm text-emerald-400 font-medium">
                                                Available for Opportunities
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Professional Bio - WITH BACKDROP BLUR */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="p-6 md:p-8 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10"
                        >
                            <h3 className="text-xl font-medium text-white mb-6">Professional Summary</h3>

                            <div className="space-y-4">
                                <p className="text-gray-300 leading-relaxed">
                                    I am a detail-oriented and enthusiastic fresh graduate with a strong foundation in
                                    frontend development and design. I thrive in challenging, dynamic environments,
                                    where I apply analytical skills to solve real-world problems.
                                </p>

                                <p className="text-gray-300 leading-relaxed">
                                    I am a quick learner and am dedicated to continuous improvement. Seeking an opportunity
                                    to gain professional experience and contribute to impactful projects within a
                                    collaborative development team.
                                </p>

                                {/* Key Attributes */}
                                <div className="pt-6 mt-6 border-t border-white/10">
                                    <h4 className="text-sm text-gray-400 mb-4 tracking-widest">KEY ATTRIBUTES</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {[
                                            "Frontend Development",
                                            "UI/UX Design",
                                            "Problem Solving",
                                            "Quick Learner",
                                            "Analytical Thinking",
                                            "Team Collaboration",
                                            "Continuous Improvement",
                                            "Detail-Oriented"
                                        ].map((attr, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1.5 rounded-full backdrop-blur-sm bg-white/5 border border-white/10 text-sm text-gray-300 hover:bg-white/10 transition-colors duration-300"
                                            >
                                                {attr}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column: Photo & Education */}
                    <div className="space-y-6 md:space-y-8">
                        {/* Profile Photo */}
                        <motion.div
                            style={{ y: photoY }}
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="relative group"
                        >
                            {/* Photo Container */}
                            <div className="relative h-[280px] sm:h-[320px] md:h-[400px] rounded-2xl overflow-hidden">
                                {/* Background with blur */}
                                <div className="absolute inset-0 backdrop-blur-sm bg-gradient-to-br from-gray-800/50 via-gray-900/50 to-black/50">
                                    <img 
                                        src="/images/cvimg.png" 
                                        alt="Sineth Vidushan" 
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                {/* Gradient overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                                {/* Border glow */}
                                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-[1px]">
                                    <div className="w-full h-full rounded-2xl bg-gradient-to-br from-blue-500/30 via-cyan-500/30 to-transparent" />
                                </div>
                            </div>

                            {/* Photo Caption */}
                            <div className="mt-6 text-center">
                                <h3 className="text-xl font-medium text-white mb-2">Sineth Vidushan</h3>
                                <p className="text-gray-400">Full-Stack Developer & Designer</p>
                            </div>
                        </motion.div>

                        {/* Education Section */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-8 h-px bg-gradient-to-r from-white to-transparent" />
                                <h3 className="text-xl font-medium text-white">Education & Certifications</h3>
                            </div>

                            <div className="space-y-4">
                                {educationItems.map((edu) => (
                                    <EducationCard
                                        key={edu.id}
                                        edu={edu}
                                        isExpanded={expandedCard === edu.id}
                                        onToggle={() => setExpandedCard(expandedCard === edu.id ? null : edu.id)}
                                    />
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Certifications Section */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="max-w-6xl mx-auto mt-20 md:mt-32"
                >
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-4 mb-6">
                            <div className="w-12 h-px bg-gradient-to-r from-transparent to-white" />
                            <h3 className="text-2xl md:text-3xl font-medium text-white">Certifications</h3>
                            <div className="w-12 h-px bg-gradient-to-r from-white to-transparent" />
                        </div>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            Professional certifications and verified skill badges
                        </p>
                    </div>

                    {/* Certifications Grid - WITH BACKDROP BLUR */}
                    <div className="max-w-3xl mx-auto space-y-6">
                        {[
                            {
                                title: "LinkedIn Learning",
                                period: "2022-2025",
                                description: "Professional Skills Development",
                                color: "from-blue-500/20 to-cyan-500/20",
                                border: "border-blue-200/30",
                                logo: "/logos/in.jpg"
                            },
                            {
                                title: "FSD Academy",
                                period: "2023",
                                description: "Android Development Certification",
                                color: "from-purple-500/20 to-pink-500/20",
                                border: "border-purple-200/30",
                                logo: "/logos/fsd.png"
                            },
                            {
                                title: "ESoft Metro College",
                                period: "2019",
                                description: "Pearson Assured Diploma in IT & English",
                                color: "from-emerald-500/20 to-teal-500/20",
                                border: "border-emerald-200/30",
                                logo: "/logos/esoft1.png"
                            }
                        ].map((cert, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className={`p-6 rounded-2xl backdrop-blur-xl bg-gradient-to-r ${cert.color} border ${cert.border}`}
                            >
                                <div className="flex flex-col sm:flex-row items-center gap-6">
                                    <div className="w-16 h-16 rounded-xl backdrop-blur-sm bg-white/10 flex items-center justify-center p-2">
                                        <img
                                            src={cert.logo}
                                            alt={cert.title}
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                    <div className="flex-1 text-center sm:text-left">
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                            <h4 className="text-xl font-medium text-white">{cert.title}</h4>
                                            <span className="text-sm text-gray-400 px-3 py-1 rounded-full backdrop-blur-sm bg-white/5">
                                                {cert.period}
                                            </span>
                                        </div>
                                        <p className="text-gray-300 mt-2">{cert.description}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Educational Affiliations Section */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="max-w-6xl mx-auto mt-20 md:mt-32"
                >
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-4 mb-6">
                            <div className="w-12 h-px bg-gradient-to-r from-transparent to-white" />
                            <h3 className="text-2xl md:text-3xl font-medium text-white">Educational Affiliations</h3>
                            <div className="w-12 h-px bg-gradient-to-r from-white to-transparent" />
                        </div>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            Recognized partnerships with leading educational institutions
                        </p>
                    </div>

                    {/* Logo Grid - WITH BACKDROP BLUR */}
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                        {educationLogos.map((logo, index) => (
                            <LogoCard key={logo.id} logo={logo} index={index} />
                        ))}
                    </div>
                </motion.div>

                {/* Contact CTA - WITH BACKDROP BLUR */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="max-w-2xl mx-auto mt-20 text-center"
                >
                    <p className="text-gray-400 mb-6">Interested in working together?</p>
                    <a
                        href="#contact"
                        className="inline-flex items-center gap-3 px-8 py-4 rounded-full backdrop-blur-lg bg-gradient-to-r from-blue-600/80 to-cyan-500/80 text-white font-medium text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/25 hover:scale-105"
                    >
                        <span>Get In Touch</span>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </a>
                </motion.div>
            </div>
        </section>
    );
}

// Education Card Component - UPDATED WITH BLUR
function EducationCard({ edu, isExpanded, onToggle }) {
    return (
        <motion.div
            layout
            className={`rounded-2xl transition-all duration-300 overflow-hidden cursor-pointer backdrop-blur-xl
                ${isExpanded ? 'bg-white/10 border-white/20' : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/15'} border`}
            onClick={onToggle}
        >
            <div className="p-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex items-start gap-4">
                        {/* Logo/Icon */}
                        <div className={`w-12 h-12 rounded-xl backdrop-blur-sm ${edu.color} flex items-center justify-center`}>
                            {edu.icon}
                        </div>

                        {/* Education Details */}
                        <div className="flex-1 min-w-0">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1">
                                <h4 className="text-base sm:text-lg font-medium text-white leading-snug">
                                    {edu.institution}
                                </h4>
                                <span className="text-sm text-gray-400 px-2 py-1 rounded-full backdrop-blur-sm bg-white/5">
                                    {edu.period}
                                </span>
                            </div>

                            <p className="text-gray-300 mb-1">{edu.degree}</p>

                            {edu.affiliation && (
                                <p className="text-sm text-gray-400 block break-words">
                                    {edu.affiliation}
                                </p>
                            )}

                            {/* Certificate Link */}
                            <div className="mt-3">
                                <a
                                    href={edu.certificateLink}
                                    onClick={(e) => e.stopPropagation()}
                                    className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors duration-300"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <FaExternalLinkAlt className="w-3 h-3" />
                                    View Certificate
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Expand/Collapse Button */}
                    <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="w-8 h-8 rounded-full backdrop-blur-sm bg-white/10 flex items-center justify-center"
                    >
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </motion.div>
                </div>

                {/* Expandable Content */}
                <motion.div
                    initial={false}
                    animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                >
                    <div className="pt-6 mt-6 border-t border-white/10">
                        <h5 className="text-sm text-gray-400 mb-4 tracking-widest">COURSES & MODULES</h5>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {edu.modules.map((module, idx) => (
                                <div
                                    key={idx}
                                    className="px-3 py-2 rounded-lg backdrop-blur-sm bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-300"
                                >
                                    <p className="text-sm text-gray-300">{module}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}

// Logo Card Component - UPDATED WITH BLUR
function LogoCard({ logo, index }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -6 }}
            className="group relative"
        >
            <div className={`p-6 rounded-2xl backdrop-blur-xl bg-gradient-to-br ${logo.color} border ${logo.border} hover:border-white/30 transition-all duration-300 h-full flex flex-col items-center justify-center`}>
                {/* Logo Container */}
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl backdrop-blur-sm bg-white/10 flex items-center justify-center mb-4 p-2">
                    <img
                        src={logo.logo}
                        alt={logo.name}
                        className="w-full h-full object-contain"
                    />
                </div>

                {/* Institution Name */}
                <h4 className="text-base md:text-lg font-medium text-white text-center mb-2">
                    {logo.name}
                </h4>

                {/* Description */}
                <p className="text-xs md:text-sm text-gray-400 text-center">
                    {logo.description}
                </p>
            </div>
        </motion.div>
    );
}