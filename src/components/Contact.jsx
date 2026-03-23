"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { FaExternalLinkAlt } from "react-icons/fa";


import {
    FaWhatsapp,
    FaEnvelope,
    FaLinkedin,
    FaInstagram,
    FaGithub,
    FaPhone,
    FaPaperPlane,
    FaCheck,
    FaFire,
    FaGlobe,
    FaMobileAlt,
    FaPalette,
    FaTools
} from "react-icons/fa";
import { SiUpwork } from "react-icons/si";


export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [copiedEmail, setCopiedEmail] = useState(false);



    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        console.log("Form submitted:", formData);
        setIsSubmitting(false);
        setIsSubmitted(true);

        // Reset form after 3 seconds
        setTimeout(() => {
            setIsSubmitted(false);
            setFormData({
                name: "",
                email: "",
                subject: "",
                message: ""
            });
        }, 3000);
    };

    const copyEmailToClipboard = () => {
        navigator.clipboard.writeText("sinethvidushan9088@gmail.com");
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2000);
    };

    const projectsByCategory = [
        {
            category: "Web Development",
            icon: <FaGlobe className="w-6 h-6 text-blue-400" />,
            projects: [
                {
                    title: "E-commerce Platform",
                    description: "Full-stack e-commerce with React, Node.js, and MongoDB",
                    status: "Completed"
                },
                {
                    title: "Portfolio Websites",
                    description: "Custom portfolio sites for creatives and professionals",
                    status: "Ongoing"
                }
            ]
        },
        {
            category: "Mobile Apps",
            icon: <FaMobileAlt className="w-6 h-6 text-purple-400" />,
            projects: [
                {
                    title: "Task Management App",
                    description: "Cross-platform task manager with React Native",
                    status: "Completed"
                },
                {
                    title: "Fitness Tracker",
                    description: "Health & fitness app with real-time analytics",
                    status: "In Development"
                }
            ]
        },
        {
            category: "UI/UX Design",
            icon: <FaPalette className="w-6 h-6 text-pink-400" />,
            projects: [
                {
                    title: "Brand Identity",
                    description: "Complete brand design systems and guidelines",
                    status: "Completed"
                },
                {
                    title: "Dashboard Designs",
                    description: "Complex data visualization interfaces",
                    status: "Ongoing"
                }
            ]
        },
        {
            category: "Development & Maintenance",
            icon: <FaTools className="w-6 h-6 text-amber-400" />,
            projects: [
                {
                    title: "API Development",
                    description: "RESTful APIs with Node.js and Express",
                    status: "Completed"
                },
                {
                    title: "Website Maintenance",
                    description: "Regular updates, security, and performance optimization",
                    status: "Ongoing"
                }
            ]
        }
    ];

    const contactMethods = [
        {
            name: "WhatsApp/Call",
            value: "+94 76 556 9088",
            icon: <FaWhatsapp className="w-6 h-6 text-green-400" />,
            link: "https://wa.me/94765569088",
            color: "from-green-500/10 to-emerald-500/5",
            border: "border-green-500/20",
            hoverBorder: "hover:border-green-500/40"
        },
        {
            name: "Email",
            value: "sinethvidushan9088@gmail.com",
            icon: <FaEnvelope className="w-6 h-6 text-blue-400" />,
            action: copyEmailToClipboard,
            color: "from-blue-500/10 to-cyan-500/5",
            border: "border-blue-500/20",
            hoverBorder: "hover:border-blue-500/40"
        },
        {
            name: "LinkedIn",
            value: "@sineth-vidushan",
            icon: <FaLinkedin className="w-6 h-6 text-[#0A66C2]" />,
            link: "https://linkedin.com/in/sineth-vidushan-772794255",
            color: "from-[#0A66C2]/10 to-blue-500/5",
            border: "border-[#0A66C2]/20",
            hoverBorder: "hover:border-[#0A66C2]/40"
        },
        {
            name: "Instagram",
            value: "@sineth_vidushan",
            icon: <FaInstagram className="w-6 h-6 text-pink-400" />,
            link: "https://instagram.com/sineth_vidushan",
            color: "from-pink-500/10 to-rose-500/5",
            border: "border-pink-500/20",
            hoverBorder: "hover:border-pink-500/40"
        }
    ];

    const freelancePlatforms = [
        {
            name: "Fiverr",
            icon: <FaFire className="w-6 h-6 text-[#1DBF73]" />, // Using FaFire for Fiverr
            link: "https://www.fiverr.com/sinethk/buying?source=avatar_menu_profile",
            description: "Freelance services starting at $25",
            color: "from-[#1DBF73]/10 to-emerald-500/5",
            border: "border-[#1DBF73]/20",
            hoverBorder: "hover:border-[#1DBF73]/40"
        },
    ];

    return (
        <section className="relative min-h-screen bg-black overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0">
                <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black" />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:60px_60px]" />
            </div>

            {/* Floating shapes */}
            <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-r from-blue-600/20 to-cyan-500/20 blur-[120px] pointer-events-none" />
            <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-r from-purple-600/20 to-pink-500/20 blur-[120px] pointer-events-none" />

            <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20">
                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="max-w-6xl mx-auto mb-16 text-center"
                >
                    <div className="inline-flex items-center gap-3 mb-6">
                        <div className="w-12 h-px bg-gradient-to-r from-white to-transparent" />
                        <span className="text-sm text-gray-400 tracking-widest font-light">
                            GET IN TOUCH
                        </span>
                        <div className="w-12 h-px bg-gradient-to-r from-transparent to-white" />
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight mb-6">
                        <span className="text-white">Let's </span>
                        <span className="text-transparent bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text">
                            Work Together
                        </span>
                    </h1>

                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Have a project in mind? Let's discuss how we can bring your ideas to life.
                    </p>
                </motion.div>

                {/* Main Content Grid */}
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    {/* Left Column: Contact Info & Freelance */}
                    <div className="space-y-8">
                        {/* Name Card */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="p-8 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10"
                        >
                            <div className="flex items-center gap-6">
                                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-1 flex items-center justify-center backdrop-blur-sm">
                                    <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center overflow-hidden">
                                        <img src="/images/cvimg.png" alt="Profile Picture" className="w-full h-full object-cover" />
                                    </div>
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-white mb-2">Sineth Vidushan</h2>
                                    <p className="text-gray-400">Full-Stack Developer & Designer</p>
                                    <div className="flex items-center gap-3 mt-4">
                                        <a
                                            href="https://github.com/yourusername"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="p-2 rounded-lg backdrop-blur-sm bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-300"
                                        >
                                            <FaGithub className="w-5 h-5 text-gray-300" />
                                        </a>
                                        <a
                                            href="https://linkedin.com/in/sineth-vidushan-772794255"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="p-2 rounded-lg backdrop-blur-sm bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-300"
                                        >
                                            <FaLinkedin className="w-5 h-5 text-[#0A66C2]" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Contact Methods */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                        >
                            <h3 className="text-xl font-medium text-white mb-6">Direct Contact</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {contactMethods.map((method, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        whileHover={{ y: -4 }}
                                        className={`p-6 rounded-2xl backdrop-blur-xl bg-gradient-to-br ${method.color} border ${method.border} ${method.hoverBorder} hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 cursor-pointer`}
                                        onClick={method.action || (() => window.open(method.link, '_blank'))}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-lg backdrop-blur-sm bg-white/10 flex items-center justify-center">
                                                {method.icon}
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-400 mb-1">{method.name}</p>
                                                <p className="text-white font-light text-sm">{method.value}</p>
                                                {method.name === "Email" && copiedEmail && (
                                                    <div className="flex items-center gap-1 mt-1">
                                                        <FaCheck className="w-3 h-3 text-green-400" />
                                                        <span className="text-xs text-green-400">Copied!</span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Freelance Platforms */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <h3 className="text-xl font-medium text-white mb-6">Freelance Platforms</h3>
                            <div className="space-y-4">
                                {freelancePlatforms.map((platform, index) => (
                                    <motion.a
                                        key={index}
                                        href={platform.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        whileHover={{ x: 4 }}
                                        className={`block p-6 rounded-2xl backdrop-blur-xl bg-gradient-to-br ${platform.color} border ${platform.border} ${platform.hoverBorder} hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300`}
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-lg backdrop-blur-sm bg-white/10 flex items-center justify-center">
                                                    {platform.icon}
                                                </div>
                                                <div>
                                                    <h4 className="text-lg font-medium text-white">{platform.name}</h4>
                                                    <p className="text-sm text-gray-300">{platform.description}</p>
                                                </div>
                                            </div>
                                            <div className="text-gray-400">
                                                <FaExternalLinkAlt className="w-4 h-4" />
                                            </div>
                                        </div>
                                    </motion.a>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column: Projects Breakdown & Contact Form */}
                    <div className="space-y-8">
                        {/* Projects Breakdown */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-8 h-px bg-gradient-to-r from-white to-transparent" />
                                <h3 className="text-xl font-medium text-white">Projects Breakdown</h3>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {projectsByCategory.map((category, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        whileHover={{ y: -4 }}
                                        className="p-6 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-white/20 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300"
                                    >
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                                                {category.icon}
                                            </div>
                                            <h4 className="text-lg font-medium text-white">{category.category}</h4>
                                        </div>

                                        <div className="space-y-4">
                                            {category.projects.map((project, pIndex) => (
                                                <div key={pIndex} className="p-4 rounded-xl backdrop-blur-sm bg-white/5 border border-white/10">
                                                    <div className="flex items-start justify-between mb-2">
                                                        <h5 className="font-medium text-white">{project.title}</h5>
                                                        <span className={`text-xs px-2 py-1 rounded-full ${project.status === 'Completed' ? 'bg-green-500/20 text-green-400' :
                                                                project.status === 'Ongoing' ? 'bg-blue-500/20 text-blue-400' :
                                                                    'bg-amber-500/20 text-amber-400'
                                                            }`}>
                                                            {project.status}
                                                        </span>
                                                    </div>
                                                    <p className="text-sm text-gray-400">{project.description}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="p-8 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10"
                        >
                            <h3 className="text-xl font-medium text-white mb-6">Send me a message</h3>

                            {isSubmitted ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="p-8 text-center"
                                >
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center mx-auto mb-6">
                                        <FaCheck className="w-8 h-8 text-green-400" />
                                    </div>
                                    <h4 className="text-xl font-medium text-white mb-2">Message Sent!</h4>
                                    <p className="text-gray-400">Thank you for your message. I'll get back to you soon.</p>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="name" className="block text-sm text-gray-400 mb-2">
                                                Your Name
                                            </label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 rounded-xl backdrop-blur-sm bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all duration-300"
                                                placeholder="John Doe"
                                            />
                                        </div>

                                        <div>
                                            <label htmlFor="email" className="block text-sm text-gray-400 mb-2">
                                                Email Address
                                            </label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 rounded-xl backdrop-blur-sm bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all duration-300"
                                                placeholder="john@example.com"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="subject" className="block text-sm text-gray-400 mb-2">
                                            Subject
                                        </label>
                                        <input
                                            type="text"
                                            id="subject"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 rounded-xl backdrop-blur-sm bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all duration-300"
                                            placeholder="Project Inquiry"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-sm text-gray-400 mb-2">
                                            Message
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows="5"
                                            className="w-full px-4 py-3 rounded-xl backdrop-blur-sm bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all duration-300 resize-none"
                                            placeholder="Tell me about your project..."
                                        />
                                    </div>

                                    <motion.button
                                        type="submit"
                                        disabled={isSubmitting}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-medium text-lg transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isSubmitting ? (
                                            <span className="flex items-center justify-center gap-2">
                                                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                Sending...
                                            </span>
                                        ) : (
                                            <span className="flex items-center justify-center gap-2">
                                                <FaPaperPlane className="w-5 h-5" />
                                                Send Message
                                            </span>
                                        )}
                                    </motion.button>
                                </form>
                            )}
                        </motion.div>
                    </div>
                </div>

                {/* Footer Note */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="max-w-2xl mx-auto mt-16 text-center"
                >
                    <p className="text-gray-500 text-sm">
                        Typically respond within 24 hours. Feel free to reach out through any of the platforms above.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}