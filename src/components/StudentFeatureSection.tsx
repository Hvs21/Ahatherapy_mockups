'use client';

import { motion } from 'framer-motion';
import { MessageCircle, Library, Calendar, ShieldCheck, User } from 'lucide-react';
import Image from 'next/image';

export function StudentFeatureSection() {
    return (
        <section className="py-16 md:py-24 bg-white text-zinc-900 relative overflow-hidden flex items-center min-h-screen px-4 md:px-0">
            <div className="absolute center w-[700px] h-[700px] bg-emerald-50 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 relative z-10 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8 md:gap-12 lg:gap-16 items-center">

                    {/* Left: Phone Mockup */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="flex justify-center"
                    >
                        <div className="relative w-[280px] sm:w-[320px] h-[570px] sm:h-[650px] bg-zinc-900 border-[12px] sm:border-[14px] border-zinc-800 rounded-[44px] sm:rounded-[50px] shadow-2xl overflow-hidden flex flex-col mx-auto">
                            {/* Phone Notch */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 sm:w-32 h-6 sm:h-7 bg-zinc-800 rounded-b-2xl z-20" />

                            {/* Phone UI Header */}
                            <div className="bg-emerald-600 h-24 p-6 pt-10 flex justify-between items-start text-white relative z-10 rounded-[38px]">
                                <div>
                                    <div className="text-lg">Good Evening, <span className="font-bold italic">Rohan</span></div>
                                </div>
                                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                                    <User className="w-4 h-4" />
                                </div>
                            </div>

                            {/* App Bodies */}
                            <div className="flex-1 bg-zinc-50 p-4 -mt-6 rounded-t-3xl relative z-10 overflow-hidden">

                                {/* Broadcast Card */}
                                <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-4 rounded-2xl shadow-sm mb-4 border border-emerald-100 flex items-start gap-3">
                                    <div className="w-8 h-8 rounded-full bg-emerald-200 flex items-center justify-center shrink-0">
                                        <Image src="/assets/landing/logomark.png" width={16} height={16} alt="Director" className="opacity-80" />
                                    </div>
                                    <div>
                                        <div className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider mb-0.5">Campus Director Says</div>
                                        <p className="text-xs text-emerald-900 leading-snug">"Exams are near. Remember to take breaks. We are here for you."</p>
                                    </div>
                                </div>

                                {/* Mood Card */}
                                <div className="bg-white p-4 rounded-2xl shadow-sm mb-4 border border-zinc-100">
                                    <div className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">How are you feeling?</div>
                                    <div className="flex justify-between text-2xl">
                                        <span>😔</span><span>😐</span><span>🙂</span><span className="bg-emerald-100 p-1 rounded-lg">😌</span><span>😄</span>
                                    </div>
                                </div>

                                {/* Chat Preview */}
                                <div className="bg-white p-4 rounded-2xl shadow-sm mb-4 border border-zinc-100">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                                            <Image src="/assets/landing/logomark.png" width={24} height={24} alt="AI" className="opacity-80" />
                                        </div>
                                        <div>
                                            <div className="font-bold text-zinc-900 text-sm">Aha Care Assistant</div>
                                            <div className="text-[10px] text-zinc-400">Active Now</div>
                                        </div>
                                    </div>
                                    <div className="bg-zinc-50 p-2 rounded-lg text-xs text-zinc-600 mb-2 rounded-tl-none">
                                        Hi Rohan, I noticed you've been sleeping less lately. Want to talk about it?
                                    </div>
                                    <div className="flex gap-2">
                                        <button className="bg-emerald-600 text-white text-[10px] px-3 py-1.5 rounded-full shadow-md">Sure, let's talk</button>
                                        <button className="bg-white border border-zinc-200 text-zinc-500 text-[10px] px-3 py-1.5 rounded-full shadow-sm">Not now</button>
                                    </div>
                                    <p className="text-[8px] text-zinc-400 mt-2 text-center">Verified by Clinical Psychologists</p>
                                </div>

                                {/* Quick Actions */}
                                <div className="grid grid-cols-2 gap-2 mb-3">
                                    <div className="bg-blue-50 p-2.5 rounded-xl border border-blue-100 flex flex-col items-center justify-center gap-1.5 h-16">
                                        <MessageCircle className="w-5 h-5 text-blue-500" />
                                        <span className="text-[9px] font-bold text-blue-800 text-center">Chat with Counselor</span>
                                    </div>
                                    <div className="bg-purple-50 p-2.5 rounded-xl border border-purple-100 flex flex-col items-center justify-center gap-1.5 h-16">
                                        <Library className="w-5 h-5 text-purple-500" />
                                        <span className="text-[9px] font-bold text-purple-800 text-center">Self-Help Tools</span>
                                    </div>
                                </div>

                            </div>


                        </div>
                    </motion.div>


                    {/* Right: Narrative */}
                    <div className="text-left mt-8 lg:mt-0">
                        <span className="text-emerald-700 font-bold tracking-widest uppercase text-xs md:text-sm mb-3 md:mb-4 block">Student Experience</span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-900 mb-4 md:mb-6 leading-tight">
                            The First Line of Defense: <br /><span className="text-emerald-600">24/7 & Always Accessible</span>
                        </h2>
                        <p className="text-base md:text-lg text-zinc-600 mb-6 md:mb-8 leading-relaxed">
                            We bridge the gap between hesitation and help. A clinically-grounded AI companion that students actually trust enough to open up to.
                        </p>

                        <div className="grid gap-6 md:gap-8">
                            {[
                                { title: "Frictionless Access", desc: "Zero wait times. Immediate 24/7 triage that captures distress in real-time.", icon: <User className="w-6 h-6 text-emerald-600" /> },
                                { title: "Complete Anonymity", desc: "A judgment-free zone. Total anonymity empowers students to report issues early.", icon: <ShieldCheck className="w-6 h-6 text-emerald-600" /> },
                                { title: "Clinical Safety Guardrails", desc: "Smart risk detection. AI instantly flags high-risk language (SOS) and triggers human protocols.", icon: <MessageCircle className="w-6 h-6 text-emerald-600" /> },
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100 h-fit">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-zinc-900 mb-1">{item.title}</h4>
                                        <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
