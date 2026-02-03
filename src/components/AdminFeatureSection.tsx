'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { BarChart3, Map, AlertTriangle } from 'lucide-react';

export function AdminFeatureSection() {
    return (
        <section className="py-16 md:py-24 bg-white text-zinc-900 relative overflow-hidden flex items-center min-h-screen px-4 md:px-0">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-50 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 relative z-10 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-8 md:gap-12 lg:gap-16 items-center">

                    {/* Left: The Dashboard UI */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative"
                    >
                        <div className="bg-zinc-50 border border-zinc-200 rounded-3xl p-6 shadow-2xl">
                            <div className="mb-6">
                                <div className="flex justify-between items-center mb-6">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <Image src="/assets/landing/logomark.png" width={16} height={16} alt="Aha" className="opacity-80" />
                                            <span className="text-xs font-bold text-emerald-800 tracking-wide">AHATHERAPY ADMIN</span>
                                        </div>
                                        <h3 className="font-bold text-zinc-900 text-lg">Institution Health Overview</h3>
                                        <div className="text-xs text-zinc-500">Welcome, Dean Sharma • 12,402 Students</div>
                                    </div>
                                    <div className="bg-white border border-zinc-200 px-3 py-1 rounded-lg text-xs font-bold text-zinc-600">Export Report</div>
                                </div>

                                {/* Tabs */}
                                <div className="flex gap-2">
                                    <div className="px-3 py-1.5 bg-emerald-100/50 text-emerald-800 text-xs font-bold rounded-lg border border-emerald-200">Dashboard</div>
                                    <div className="px-3 py-1.5 bg-white text-zinc-500 text-xs font-bold rounded-lg border border-zinc-200 hover:bg-zinc-50 transition-colors">Conduct Surveys</div>
                                    <div className="px-3 py-1.5 bg-white text-zinc-500 text-xs font-bold rounded-lg border border-zinc-200 hover:bg-zinc-50 transition-colors">Broadcast Message</div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="bg-white p-4 rounded-xl border border-zinc-100 shadow-sm">
                                    <div className="text-xs text-zinc-400 font-bold uppercase mb-1">Total Sessions</div>
                                    <div className="text-3xl font-bold text-zinc-900">842</div>
                                    <div className="text-[10px] text-green-500 font-bold mt-1">↑ 12% vs last month</div>
                                </div>
                                <div className="bg-white p-4 rounded-xl border border-zinc-100 shadow-sm">
                                    <div className="text-xs text-zinc-400 font-bold uppercase mb-1">Top Concern</div>
                                    <div className="text-xl font-bold text-zinc-900 mt-1">Academic Stress</div>
                                    <div className="text-[10px] text-zinc-400 mt-1">Found in 64% of check-ins</div>
                                </div>
                            </div>

                            {/* Heatmap Visual */}
                            <div className="bg-white p-4 rounded-xl border border-zinc-100 shadow-sm mb-4">
                                <h4 className="text-xs font-bold text-zinc-500 uppercase mb-3">Campus Stress Heatmap</h4>
                                <div className="grid grid-cols-4 gap-2 h-32">
                                    {/* Mock heatmap cells */}
                                    <div className="bg-green-100 rounded-md relative group"><span className="absolute bottom-1 left-1 text-[8px] font-bold opacity-0 group-hover:opacity-100">Hostel A</span></div>
                                    <div className="bg-red-400 rounded-md relative group"><span className="absolute bottom-1 left-1 text-[8px] font-bold text-white opacity-0 group-hover:opacity-100">Hostel B</span></div>
                                    <div className="bg-green-200 rounded-md relative group"></div>
                                    <div className="bg-yellow-200 rounded-md relative group"></div>
                                    <div className="bg-green-50 rounded-md relative group"></div>
                                    <div className="bg-green-100 rounded-md relative group"></div>
                                    <div className="bg-red-200 rounded-md relative group"></div>
                                    <div className="bg-green-100 rounded-md relative group"></div>
                                </div>
                                <div className="flex justify-between items-center mt-2">
                                    <div className="flex items-center gap-2 text-[10px] text-zinc-400">
                                        <div className="w-2 h-2 bg-red-400 rounded-full" /> High Risk
                                        <div className="w-2 h-2 bg-green-100 rounded-full" /> Low Risk
                                    </div>
                                    <div className="text-[10px] text-red-500 font-bold bg-red-50 px-2 py-0.5 rounded">Alert: Hostel B Spike</div>
                                </div>
                            </div>
                        </div>

                        {/* Floating Admin Insight Card */}
                        <div className="absolute -bottom-6 -right-6 bg-zinc-900 text-white p-4 rounded-xl shadow-xl w-64 border border-zinc-700">
                            <div className="flex items-center gap-2 mb-2 text-yellow-500 font-bold text-xs uppercase">
                                <AlertTriangle className="w-4 h-4" /> Insight
                            </div>
                            <p className="text-xs text-zinc-300 leading-relaxed">
                                "Exam anxiety is peaking in <b>Hostel B (Engineering)</b> 2 weeks before mid-terms. Recommend deploying on-site workshop."
                            </p>
                        </div>
                    </motion.div>

                    {/* Right: Narrative */}
                    <div>
                        <span className="text-emerald-600 font-bold tracking-widest uppercase text-xs md:text-sm mb-3 md:mb-4 block">Admin Insights</span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-900 mb-4 md:mb-6 leading-tight">
                            The Pulse of <br /><span className="text-emerald-600">Your Campus.</span>
                        </h2>
                        <p className="text-base md:text-lg text-zinc-600 mb-6 md:mb-8 leading-relaxed">
                            Eliminate the guesswork in student wellness. Access real-time, anonymized insights to spot trends and deploy support <b className="text-zinc-900">before</b> a crisis emerges.
                        </p>

                        <div className="space-y-8">
                            <div>
                                <h4 className="flex items-center gap-2 font-bold text-zinc-900 text-lg mb-2">
                                    <Map className="w-5 h-5 text-emerald-600" /> Hyper-Local Visibility
                                </h4>
                                <p className="text-zinc-500 text-sm">Pinpoint stress hotspots by <b className="text-zinc-700">department, batch, or hostel block.</b> Know exactly which cohorts need immediate attention.</p>
                            </div>
                            <div>
                                <h4 className="flex items-center gap-2 font-bold text-zinc-900 text-lg mb-2">
                                    <BarChart3 className="w-5 h-5 text-emerald-600" /> Impact & Efficacy
                                </h4>
                                <p className="text-zinc-500 text-sm">Demonstrate the <b className="text-zinc-700">real value</b> of your wellness initiatives. Track engagement and improvement rates to back your decisions with <b className="text-zinc-700">evidence</b>.</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
