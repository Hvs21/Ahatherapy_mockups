'use client';

import { motion } from 'framer-motion';
import { Users, Presentation, Shield, Plug, Server } from 'lucide-react';

export function FinalOfferingSection() {
    return (
        <section className="h-screen bg-white text-zinc-900 relative overflow-hidden flex items-center px-4 md:px-0 snap-start">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-50 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-50 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 relative z-10 w-full max-w-6xl">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <span className="text-emerald-600 font-bold tracking-widest uppercase text-xs md:text-sm mb-2 block">Complete Offering</span>
                    <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-zinc-900 leading-tight">
                        <span className="text-emerald-600">Beyond Software.</span> <br />A Full Mental Health Partnership.
                    </h2>
                </motion.div>

                {/* Two Major Offerings */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">

                    {/* 1. Therapist Community */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="bg-gradient-to-br from-emerald-50 to-white border border-emerald-100 rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-shadow"
                    >
                        <div className="w-14 h-14 bg-emerald-600 rounded-2xl flex items-center justify-center mb-5 shadow-lg shadow-emerald-200">
                            <Users className="w-7 h-7 text-white" />
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold text-zinc-900 mb-3">
                            200+ Therapist Community
                        </h3>
                        <p className="text-zinc-600 text-sm md:text-base leading-relaxed mb-4">
                            Leverage our network for <strong>on-demand 1:1 counseling</strong>, private in-person sessions, and virtual consultations. Your employees get access to vetted, experienced professionals.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            <span className="px-3 py-1.5 bg-white border border-emerald-200 rounded-lg text-xs font-medium text-emerald-700">On-demand 1:1</span>
                            <span className="px-3 py-1.5 bg-white border border-emerald-200 rounded-lg text-xs font-medium text-emerald-700">In-person</span>
                            <span className="px-3 py-1.5 bg-white border border-emerald-200 rounded-lg text-xs font-medium text-emerald-700">Virtual</span>
                        </div>
                    </motion.div>

                    {/* 2. Custom Workshops */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="bg-gradient-to-br from-purple-50 to-white border border-purple-100 rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-shadow"
                    >
                        <div className="w-14 h-14 bg-purple-600 rounded-2xl flex items-center justify-center mb-5 shadow-lg shadow-purple-200">
                            <Presentation className="w-7 h-7 text-white" />
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold text-zinc-900 mb-3">
                            Custom-Designed Workshops
                        </h3>
                        <p className="text-zinc-600 text-sm md:text-base leading-relaxed mb-4">
                            We <strong>co-design workshops with you</strong> to address the specific challenges your employees face — stress management, burnout prevention, team resilience, and more.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            <span className="px-3 py-1.5 bg-white border border-purple-200 rounded-lg text-xs font-medium text-purple-700">Co-designed</span>
                            <span className="px-3 py-1.5 bg-white border border-purple-200 rounded-lg text-xs font-medium text-purple-700">Interactive</span>
                            <span className="px-3 py-1.5 bg-white border border-purple-200 rounded-lg text-xs font-medium text-purple-700">Outcome-focused</span>
                        </div>
                    </motion.div>
                </div>

                {/* Three Supporting Features */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="bg-zinc-50 border border-zinc-200 rounded-2xl p-6 md:p-8"
                >
                    <div className="text-center mb-6">
                        <span className="text-zinc-500 font-medium text-sm uppercase tracking-wider">Also Included</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                        {/* Mental Health Policy */}
                        <div className="flex items-start gap-4">
                            <div className="shrink-0 w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                                <Shield className="w-5 h-5 text-emerald-600" />
                            </div>
                            <div>
                                <h4 className="font-bold text-zinc-900 text-base mb-1">Mental Health Policy</h4>
                                <p className="text-zinc-500 text-xs leading-relaxed">Build a uniform mental health policy to improve your workplace culture.</p>
                            </div>
                        </div>

                        {/* Integrations */}
                        <div className="flex items-start gap-4">
                            <div className="shrink-0 w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                                <Plug className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                                <h4 className="font-bold text-zinc-900 text-base mb-1">Slack & HRIS Integrations</h4>
                                <p className="text-zinc-500 text-xs leading-relaxed">Connect seamlessly with Slack, email, and your existing HR systems.</p>
                            </div>
                        </div>

                        {/* On-Prem Deployment */}
                        <div className="flex items-start gap-4">
                            <div className="shrink-0 w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
                                <Server className="w-5 h-5 text-amber-600" />
                            </div>
                            <div>
                                <h4 className="font-bold text-zinc-900 text-base mb-1">On-Prem Deployment</h4>
                                <p className="text-zinc-500 text-xs leading-relaxed">Deploy on your infrastructure. Your data stays with you, always.</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
