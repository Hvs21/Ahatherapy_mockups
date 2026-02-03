'use client';

import { motion } from 'framer-motion';
import { Smartphone, GraduationCap, Users } from 'lucide-react';
import Image from 'next/image';

export function EcosystemSection() {
    return (
        <section className="py-24 bg-zinc-950 text-white relative overflow-hidden flex items-center min-h-screen">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950" />

            <div className="container mx-auto px-6 relative z-10 w-full text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        The "Thinking Partner" <span className="text-emerald-400">Ecosystem.</span>
                    </h2>
                    <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-20 leading-relaxed">
                        A unified platform that connects every stakeholder in the wellness loop, ensuring no student falls through the cracks.
                    </p>
                </motion.div>

                {/* The Node Visualization */}
                <div className="relative max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center justify-items-center">

                    {/* Connector Lines (SVG) - visible on Desktop */}
                    <svg className="hidden md:block absolute top-1/2 left-0 w-full h-24 -translate-y-1/2 pointer-events-none z-0 overflow-visible">
                        <path d="M 200 50 Q 500 -50 800 50" fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="10 10" className="opacity-30" />
                        <path d="M 200 50 Q 500 150 800 50" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="10 10" className="opacity-30" />
                    </svg>


                    {/* Node 1: Student */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-zinc-900/80 backdrop-blur border border-zinc-800 p-8 rounded-3xl w-full max-w-xs relative z-10 hover:border-emerald-500/50 transition-all hover:-translate-y-2"
                    >
                        <div className="w-16 h-16 bg-zinc-800 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-emerald-900/20">
                            <Smartphone className="w-8 h-8 text-emerald-400" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Student App</h3>
                        <p className="text-zinc-500 text-sm">
                            24/7 anonymous AI support, self-care tools, and instant counselor booking.
                        </p>
                    </motion.div>

                    {/* Center Node: Aha Brain */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 }}
                        className="relative z-20"
                    >
                        <div className="w-48 h-48 rounded-full bg-gradient-to-br from-emerald-500 to-blue-600 p-1 flex items-center justify-center shadow-[0_0_100px_rgba(16,185,129,0.3)] animate-pulse-slow">
                            <div className="w-full h-full bg-zinc-950 rounded-full flex items-center justify-center flex-col">
                                <Image src="/assets/landing/logomark.png" width={64} height={64} alt="Aha Core" className="mb-2" />
                                <span className="text-white font-bold tracking-widest text-xs">CORE ENGINE</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Node 2: Counselor */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 }}
                        className="bg-zinc-900/80 backdrop-blur border border-zinc-800 p-8 rounded-3xl w-full max-w-xs relative z-10 hover:border-blue-500/50 transition-all hover:-translate-y-2"
                    >
                        <div className="w-16 h-16 bg-zinc-800 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-blue-900/20">
                            <Users className="w-8 h-8 text-blue-400" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Counselor Hub</h3>
                        <p className="text-zinc-500 text-sm">
                            Dashboard for risk prioritization, AI-notes, and secure communication.
                        </p>
                    </motion.div>
                </div>

                {/* Admin Layer Bottom */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="mt-12 inline-flex items-center gap-4 px-6 py-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors cursor-default"
                >
                    <GraduationCap className="w-5 h-5 text-yellow-400" />
                    <span className="text-sm text-zinc-300">
                        <strong>Admin Insight Layer:</strong> Real-time prevalence data & compliance reporting.
                    </span>
                </motion.div>

            </div>
        </section>
    );
}
