'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export function HeroSection() {
    return (
        <section className="hero-slide relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-teal-50 via-emerald-50 to-white px-4 md:px-0">

            {/* Campus Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/assets/campus-bg.png"
                    alt="Happy students walking towards university campus"
                    fill
                    className="object-cover object-center opacity-40"
                    priority
                />
                {/* Gradient overlay to ensure text readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/60 to-transparent" />
            </div>

            {/* Contact Button - Top Right (hidden on mobile) */}
            <div className="hidden md:block absolute top-6 right-6 z-20">
                <div className="flex flex-col items-end bg-white/80 backdrop-blur-sm text-teal-800 px-5 py-3 rounded-2xl text-sm font-medium border border-teal-100 shadow-lg">
                    <span className="text-emerald-600 text-xs font-bold uppercase tracking-wider mb-0.5">Contact Sales</span>
                    <a href="mailto:institutions@ahatherapy.com" className="hover:text-emerald-600 transition-colors font-semibold">
                        institutions@ahatherapy.com
                    </a>
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-6 lg:px-12 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">

                    {/* Left Column: Logo + Headline inside a Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="bg-white/90 backdrop-blur-md p-6 md:p-8 lg:p-10 rounded-2xl md:rounded-[2rem] shadow-2xl border border-emerald-100/50"
                    >
                        {/* Logo */}
                        <div className="mb-6">
                            <Image
                                src="/assets/landing/logo.svg"
                                alt="AhaTherapy"
                                width={150}
                                height={100}
                                className="h-12 md:h-16 lg:h-20 w-auto"
                                priority
                            />
                        </div>

                        {/* The Hook */}
                        <div className="flex flex-col gap-4">
                            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-teal-900 leading-[1.1] tracking-tight">
                                The Operating System <br />
                                for <span className="text-emerald-600">Student Wellness.</span>
                            </h1>
                            <p className="text-sm md:text-base text-teal-700/80 leading-relaxed">
                                Turn your campus into a high-performing wellness ecosystem.
                            </p>
                            <ul className="text-xs md:text-sm text-teal-700 space-y-1 mt-1">
                                <li className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                                    <span>Powered by <i className="text-teal-800 font-semibold">AI</i></span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                                    <span>Backed by <i className="text-teal-800 font-semibold">200+ Therapists</i></span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                                    <span>Strong <i className="text-teal-800 font-semibold">Mental Health Policy</i></span>
                                </li>
                            </ul>

                            {/* CTA Buttons */}
                            <div className="mt-6 flex flex-wrap gap-3">
                                <a
                                    href="https://calendar.app.google/FiJSiC4TykCSvUQy9"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 md:px-6 py-2.5 md:py-3 rounded-full font-bold shadow-lg shadow-emerald-200 transition-all text-sm md:text-base"
                                >
                                    Request a Demo
                                </a>
                                <a
                                    href="#summary"
                                    className="bg-white hover:bg-teal-50 text-teal-700 px-5 md:px-6 py-2.5 md:py-3 rounded-full font-bold border border-teal-200 transition-all text-sm md:text-base"
                                >
                                    Learn More
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Empty for now, background image shows through */}
                    <div className="hidden lg:block" />

                </div>
            </div>
        </section>
    );
}
