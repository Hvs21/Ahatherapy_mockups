'use client';

import { motion } from 'framer-motion';
import { Activity, Brain, FileText, Search, AlertTriangle, ArrowRight } from 'lucide-react';

export function CounselorFeatureSection() {
    return (
        <section className="h-screen bg-white text-zinc-900 relative overflow-hidden flex items-center px-4 md:px-0">
            <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-blue-50 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 relative z-10 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-6 md:gap-8 items-center">

                    {/* Left: Narrative */}
                    <div className="order-2 lg:order-1">
                        <span className="text-emerald-600 font-bold tracking-widest uppercase text-xs md:text-sm mb-2 block">Staff Empowerment</span>
                        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-zinc-900 mb-3 md:mb-4 leading-tight">
                            <span className="text-emerald-600">A Thinking Partner</span> <br />for Counsellors.
                        </h2>
                        <p className="text-sm md:text-base text-zinc-600 mb-4 md:mb-6 leading-relaxed">
                            Counselors are overwhelmed. Give them an AI "Second Brain" that handles the grunt work - enabling them to support 3x more students without burnout.
                        </p>

                        <div className="space-y-3">
                            {[
                                { title: "Reach more students", desc: "Stop reacting to noise. AI filters the haystack to flag the high-risk students who need immediate attention today.", icon: <Activity className="w-5 h-5 text-white" /> },
                                { title: "Instant Context", desc: "No more file-diving. Get a 360° summary of a student's history and risk patterns in seconds before the session begins.", icon: <Brain className="w-5 h-5 text-white" /> },
                                { title: "Zero Paperwork", desc: "Automated workflows. Clinical notes and compliance logs are auto-generated, freeing up hours for actual human care.", icon: <FileText className="w-5 h-5 text-white" /> },
                            ].map((item, i) => (
                                <div key={i} className="flex gap-3 p-2 rounded-xl hover:bg-zinc-50 transition-colors cursor-default border border-transparent hover:border-zinc-100">
                                    <div className="shrink-0 w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center shadow-sm mt-1">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <strong className="block text-zinc-900 text-base mb-0.5">{item.title}</strong>
                                        <p className="text-zinc-500 text-xs leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: The UI Mockup (Thinking Partner) */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="order-1 lg:order-2 relative"
                    >
                        {/* Thinking Partner UI */}
                        <div className="bg-zinc-50 border border-zinc-200 rounded-3xl shadow-2xl p-5 relative z-10 w-full max-w-3xl mx-auto scale-95">

                            {/* Header Section */}
                            <div className="flex justify-between items-start mb-5">
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md">RM</div>
                                    <div>
                                        <div className="flex items-center gap-2 mb-0.5">
                                            <h3 className="text-xl font-bold text-zinc-900">Rohan Mishra, 20</h3>
                                            <div className="p-1 rounded-md hover:bg-zinc-200 cursor-pointer">
                                                <FileText className="w-3 h-3 text-zinc-400" />
                                            </div>
                                        </div>
                                        <div className="text-[10px] text-zinc-500 font-medium">+91 98765 43210  •  whatever@rateinstitution.edu</div>
                                    </div>
                                </div>

                                <div className="flex flex-col items-end gap-2">
                                    <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                                        Dr. Ekta • Counsellor
                                    </div>
                                    <div className="flex gap-2">
                                        <button className="px-3 py-1.5 bg-white border border-zinc-200 rounded-lg text-[10px] font-bold text-zinc-700 shadow-sm hover:bg-zinc-50 transition-colors flex items-center gap-1.5">
                                            <FileText className="w-3 h-3" /> Form
                                        </button>
                                        <button className="px-3 py-1.5 bg-zinc-900 text-white rounded-lg text-[10px] font-bold shadow-md hover:bg-zinc-800 transition-colors flex items-center gap-1.5">
                                            Start Session
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Centered Pill */}
                            <div className="flex justify-center mb-6 relative">
                                <div className="bg-zinc-900 text-white px-4 py-1.5 rounded-full text-[10px] font-bold flex items-center gap-1.5 shadow-xl z-20">
                                    <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                                    Hypothesizing diagnosis...
                                </div>
                                <div className="absolute top-1/2 left-0 w-full h-px bg-zinc-200 -z-10" />
                            </div>

                            {/* The 3 Cards Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">

                                {/* 1. RISK ASSESSMENT */}
                                <div className="bg-white rounded-xl border border-red-100 shadow-sm overflow-hidden flex flex-col">
                                    <div className="bg-red-50 px-3 py-2 flex justify-between items-center border-b border-red-100">
                                        <div className="flex items-center gap-1.5 text-red-700 font-bold text-[9px] uppercase tracking-wider">
                                            <AlertTriangle className="w-3 h-3" /> Risk Assessment
                                        </div>
                                        <div className="bg-red-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full">HIGH RISK</div>
                                    </div>
                                    <div className="p-3 flex-1">
                                        <div className="flex flex-wrap gap-1.5 mb-2">
                                            <span className="bg-white border border-zinc-200 text-zinc-700 text-[9px] px-1.5 py-0.5 rounded-md font-bold shadow-sm">High Risk</span>
                                            <span className="bg-white border border-zinc-200 text-zinc-700 text-[9px] px-1.5 py-0.5 rounded-md font-bold shadow-sm">Suicidal Ideation</span>
                                        </div>
                                        <p className="text-[10px] text-zinc-500 leading-relaxed font-medium">
                                            Client exhibits high risk due to ongoing suicidal ideation. Protective factors include psychiatric engagement.
                                        </p>
                                    </div>
                                </div>

                                {/* 2. CLINICAL PATHWAYS */}
                                <div className="bg-white rounded-xl border border-purple-100 shadow-sm overflow-hidden flex flex-col">
                                    <div className="bg-purple-50 px-3 py-2 flex justify-between items-center border-b border-purple-100">
                                        <div className="flex items-center gap-1.5 text-purple-700 font-bold text-[9px] uppercase tracking-wider">
                                            <Search className="w-3 h-3" /> Clinical Pathways
                                        </div>
                                    </div>
                                    <div className="p-3 flex-1">
                                        <div className="flex flex-wrap gap-1.5 mb-2">
                                            <span className="bg-white border border-zinc-200 text-zinc-700 text-[9px] px-1.5 py-0.5 rounded-md font-bold shadow-sm">CBT/Trauma</span>
                                            <span className="bg-white border border-zinc-200 text-zinc-700 text-[9px] px-1.5 py-0.5 rounded-md font-bold shadow-sm">DBT Skills</span>
                                        </div>
                                        <p className="text-[10px] text-zinc-500 leading-relaxed font-medium">
                                            Focus on stabilization and safety planning. Introduce distress tolerance skills.
                                        </p>
                                    </div>
                                </div>

                                {/* 3. RECOMMENDATIONS */}
                                <div className="bg-white rounded-xl border border-emerald-100 shadow-sm overflow-hidden flex flex-col">
                                    <div className="bg-emerald-50 px-3 py-2 flex justify-between items-center border-b border-emerald-100">
                                        <div className="flex items-center gap-1.5 text-emerald-700 font-bold text-[9px] uppercase tracking-wider">
                                            <Activity className="w-3 h-3" /> Recommended
                                        </div>
                                    </div>
                                    <div className="p-3 flex-1 flex flex-col justify-between">
                                        <div className="flex flex-wrap gap-1.5 mb-2">
                                            <span className="bg-white border border-zinc-200 text-zinc-700 text-[9px] px-1.5 py-0.5 rounded-md font-bold shadow-sm">Psych Eval</span>
                                            <span className="bg-white border border-zinc-200 text-zinc-700 text-[9px] px-1.5 py-0.5 rounded-md font-bold shadow-sm">Daily Check</span>
                                        </div>
                                        <button className="w-full bg-emerald-600 text-white text-[10px] font-bold py-1.5 rounded-md flex items-center justify-center gap-1 hover:bg-emerald-700 transition-colors shadow-md shadow-emerald-200">
                                            Assign <ArrowRight className="w-2.5 h-2.5" />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Divider & Tabs */}
                            <div className="border-b border-zinc-200 mb-3">
                                <div className="flex gap-4">
                                    <button className="pb-2 border-b-2 border-zinc-900 text-zinc-900 font-bold text-[10px]">Background</button>
                                    <button className="pb-2 border-b-2 border-transparent text-zinc-400 font-bold text-[10px] hover:text-zinc-600">History</button>
                                    <button className="pb-2 border-b-2 border-transparent text-zinc-400 font-bold text-[10px] hover:text-zinc-600">Context</button>
                                </div>
                            </div>

                            {/* Concern Overview */}
                            <div className="bg-zinc-50 rounded-xl p-3 border border-zinc-100">
                                <div className="flex items-center gap-1.5 mb-1.5 text-[10px] font-bold text-zinc-700 uppercase">
                                    <FileText className="w-2.5 h-2.5" /> Concern Overview
                                </div>
                                <p className="text-[10px] text-zinc-500 leading-relaxed">
                                    Presents with a long-term history of depression and anxiety. Engagement with a psychiatrist is an existing protective factor.
                                </p>
                            </div>

                            {/* Floating "Recording Session" Widget */}
                            <div className="absolute -left-6 bottom-6 bg-white pr-3 pl-2 py-1.5 rounded-full shadow-lg border border-red-50 flex items-center gap-2 animate-pulse scale-90">
                                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white shadow-md">
                                    <div className="w-1.5 h-2 bg-white rounded-sm mx-0.5" />
                                    <div className="w-1.5 h-2 bg-white rounded-sm mx-0.5" />
                                </div>
                                <div className="text-[9px] font-bold text-red-500 uppercase tracking-wide">Recording...</div>
                            </div>

                            {/* Floating "Generating Notes" Toast */}
                            <div className="absolute -right-4 bottom-12 bg-white p-3 rounded-xl shadow-xl border border-zinc-100 flex items-center gap-3 z-20 max-w-[200px]">
                                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
                                <div>
                                    <div className="text-[10px] font-bold text-zinc-900">Generating Session Notes...</div>
                                    <div className="h-1 w-24 bg-zinc-100 rounded-full mt-1 overflow-hidden">
                                        <div className="h-full w-2/3 bg-emerald-500 rounded-full" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
