'use client';

import { motion } from 'framer-motion';
import { Sparkles, Smartphone, Eye, BarChart3, FileText, HeartHandshake, Users } from 'lucide-react';

export function CatalystSection() {
    return (
        <section className="pt-8 pb-16 md:pb-20 bg-white text-slate-900 relative overflow-hidden flex items-center min-h-screen px-4 md:px-0">

            <div className="container mx-auto px-4 md:px-6 relative z-10 w-full max-w-5xl">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-800 mb-2 md:mb-3 leading-tight tracking-tight">
                        The AhaTherapy <span className="text-emerald-600">Ecosystem</span>
                    </h2>
                    <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto">
                        Connecting students, counselors, leadership, and parents — in one platform.
                    </p>
                </motion.div>

                {/* Hub & Spoke Layout */}
                <div className="relative">

                    {/* Top Row: Students — Core — Oversight */}
                    <div className="flex items-center justify-center gap-4 md:gap-8 mb-6">

                        {/* Student Companion */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="flex-1 max-w-[200px] text-center p-5 rounded-2xl border border-emerald-200 bg-emerald-50/50"
                        >
                            <div className="inline-flex p-3 bg-emerald-100 rounded-xl mb-3">
                                <Smartphone className="w-6 h-6 text-emerald-600" />
                            </div>
                            <h4 className="font-bold text-slate-800 text-sm mb-1">Student Companion</h4>
                            <p className="text-xs text-slate-500">24/7 support, self-care tools, community help</p>
                        </motion.div>

                        {/* Connection Line Left */}
                        <div className="hidden md:block w-8 h-0.5 bg-gradient-to-r from-emerald-300 to-emerald-500" />

                        {/* Core */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="relative"
                        >
                            <div className="w-28 h-28 md:w-36 md:h-36 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-xl shadow-emerald-500/30">
                                <div className="text-center">
                                    <Sparkles className="w-10 h-10 md:w-12 md:h-12 text-white mx-auto mb-1" />
                                    <span className="text-white text-xs font-semibold tracking-wide">AHATHERAPY</span>
                                </div>
                            </div>
                            {/* Pulse ring */}
                            <div className="absolute inset-0 rounded-full border-2 border-emerald-400/30 animate-ping" style={{ animationDuration: '3s' }} />
                        </motion.div>

                        {/* Connection Line Right */}
                        <div className="hidden md:block w-8 h-0.5 bg-gradient-to-r from-blue-500 to-blue-300" />

                        {/* Complete Oversight */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="flex-1 max-w-[200px] text-center p-5 rounded-2xl border border-blue-200 bg-blue-50/50"
                        >
                            <div className="inline-flex p-3 bg-blue-100 rounded-xl mb-3">
                                <Eye className="w-6 h-6 text-blue-600" />
                            </div>
                            <h4 className="font-bold text-slate-800 text-sm mb-1">Complete Oversight</h4>
                            <p className="text-xs text-slate-500">Dashboard for risk prioritization and tracking</p>
                        </motion.div>

                    </div>

                    {/* Connection Line Down */}
                    <div className="hidden md:flex justify-center mb-4">
                        <div className="w-0.5 h-8 bg-gradient-to-b from-emerald-500 to-violet-500" />
                    </div>

                    {/* Leadership View */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="flex justify-center mb-10"
                    >
                        <div className="inline-flex items-center gap-4 px-6 py-4 rounded-2xl border border-violet-200 bg-violet-50/50">
                            <div className="p-3 bg-violet-100 rounded-xl">
                                <BarChart3 className="w-6 h-6 text-violet-600" />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-800 text-sm">Leadership View</h4>
                                <p className="text-xs text-slate-500">Real-time campus wellness pulse & compliance reports</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Bottom Bar: Policy + Therapists + Parents */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-col md:flex-row justify-center gap-4 md:gap-6 pt-6 border-t border-slate-200"
                    >
                        {/* Policy */}
                        <div className="flex items-center gap-3">
                            <FileText className="w-5 h-5 text-slate-400" />
                            <span className="text-sm text-slate-600"><b className="text-slate-800">Mental Health Policy:</b> Become UGC compliant</span>
                        </div>

                        <div className="hidden md:block w-px h-5 bg-slate-300" />

                        {/* Therapists */}
                        <div className="flex items-center gap-3">
                            <HeartHandshake className="w-5 h-5 text-slate-400" />
                            <span className="text-sm text-slate-600"><b className="text-slate-800">200+ Therapists:</b> On-demand human support</span>
                        </div>

                        <div className="hidden md:block w-px h-5 bg-slate-300" />

                        {/* Parents */}
                        <div className="flex items-center gap-3">
                            <Users className="w-5 h-5 text-slate-400" />
                            <span className="text-sm text-slate-600"><b className="text-slate-800">Parental Connect:</b> Keep families in the loop</span>
                        </div>
                    </motion.div>

                </div>

            </div>
        </section>
    );
}
