'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const AhaSolutionSection = () => {
    return (
        <section className="h-screen w-full flex flex-col items-center justify-center bg-gradient-to-b from-slate-50 to-white p-8 snap-start relative overflow-hidden">

            <div className="max-w-5xl w-full flex flex-col gap-12 relative z-10">

                {/* Header */}
                <div className="text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-5xl font-black text-teal-900 tracking-tight mb-4"
                    >
                        The AhaTherapy <span className="text-emerald-600">Ecosystem</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1, duration: 0.6 }}
                        className="text-lg text-slate-500 max-w-2xl mx-auto"
                    >
                        Connecting employees, therapists, and leadership — in one platform.
                    </motion.p>
                </div>

                {/* Main Ecosystem Visual */}
                <div className="flex items-center justify-center gap-6 relative">

                    {/* Left Card - Employee Companion */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="w-52 bg-white rounded-2xl border border-slate-200 p-6 shadow-lg flex flex-col items-center gap-3 text-center"
                    >
                        <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center">
                            <span className="text-2xl">📱</span>
                        </div>
                        <h3 className="font-bold text-slate-800">Employee Companion</h3>
                        <p className="text-xs text-slate-500 leading-relaxed">24/7 support, self-care tools, community help</p>
                    </motion.div>

                    {/* Connector Line */}
                    <div className="w-12 h-px bg-gradient-to-r from-slate-200 to-emerald-200" />

                    {/* Center Hub - AhaTherapy */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="w-40 h-40 rounded-full bg-white shadow-2xl shadow-emerald-200 border-4 border-emerald-100 flex flex-col items-center justify-center relative overflow-hidden"
                    >
                        <img
                            src="/images/aha-logo-center.png"
                            alt="Aha Therapy"
                            className="w-28 h-auto object-contain"
                        />
                        {/* Pulse ring */}
                        <div className="absolute inset-0 rounded-full border-2 border-emerald-400 animate-ping opacity-20" />
                    </motion.div>

                    {/* Connector Line */}
                    <div className="w-12 h-px bg-gradient-to-r from-emerald-200 to-slate-200" />

                    {/* Right Card - Complete Oversight */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        className="w-52 bg-white rounded-2xl border border-slate-200 p-6 shadow-lg flex flex-col items-center gap-3 text-center"
                    >
                        <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center">
                            <span className="text-2xl">👁️</span>
                        </div>
                        <h3 className="font-bold text-slate-800">Complete Oversight</h3>
                        <p className="text-xs text-slate-500 leading-relaxed">Dashboard for risk prioritization and tracking</p>
                    </motion.div>
                </div>

                {/* Bottom Card - Leadership View */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="mx-auto w-80 bg-white rounded-2xl border border-slate-200 p-6 shadow-lg flex items-center gap-4"
                >
                    <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-2xl">📊</span>
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-800">Leadership View</h3>
                        <p className="text-xs text-slate-500 leading-relaxed">Real-time workplace wellness pulse & compliance reports</p>
                    </div>
                </motion.div>

                {/* Bottom Pills */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    className="flex items-center justify-center gap-8 pt-8 border-t border-slate-100"
                >
                    {[
                        { icon: "📋", title: "Mental Health Policy", subtitle: "Become compliant" },
                        { icon: "👤", title: "200+ Therapists", subtitle: "On-demand human support" },
                        { icon: "🔒", title: "Privacy First", subtitle: "Anonymized insights" },
                    ].map((item, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-lg">
                                {item.icon}
                            </div>
                            <div>
                                <p className="font-bold text-sm text-slate-800">{item.title}</p>
                                <p className="text-xs text-slate-400">{item.subtitle}</p>
                            </div>
                        </div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
};
