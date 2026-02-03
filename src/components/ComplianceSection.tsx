'use client';

import { motion } from 'framer-motion';
import { Shield, Lock, FileCheck, Server } from 'lucide-react';

export function ComplianceSection() {
    return (
        <section className="h-screen bg-white text-zinc-900 relative overflow-hidden flex items-center px-4 md:px-0">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-50/50 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 relative z-10 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-8 md:gap-12 lg:gap-16 items-center">

                    {/* LEFT: Header */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-900 mb-4 md:mb-6 leading-tight drop-shadow-sm">
                                The Gold Standard <br />
                                <span className="text-emerald-600">for Campus Care.</span>
                            </h2>
                            <p className="text-base md:text-lg text-zinc-600 max-w-sm leading-relaxed">
                                Beyond compliance. Future-proof infrastructure solving the structural challenges of campus care.
                            </p>
                        </motion.div>
                    </div>

                    {/* RIGHT: Chevrons (Problem -> Solution) */}
                    <div>
                        <div className="flex flex-col gap-4">
                            {[
                                {
                                    problem: "Problem: Structurally impossible to hire 50+ counselors.",
                                    solution: "The 1:500 Scale Multiplier",
                                    desc: "Scale your existing team to support 10x more students immediately.",
                                    icon: <Server className="w-5 h-5 text-emerald-600" />
                                },
                                {
                                    problem: "Problem: Stigma & mistrust prevent reporting.",
                                    solution: "Zero-Knowledge Architecture",
                                    desc: "End-to-end encryption means even Admins cannot view chats without consent.",
                                    icon: <Lock className="w-5 h-5 text-emerald-600" />
                                },
                                {
                                    problem: "Problem: Institutional liability for missed crises.",
                                    solution: "The Liability Shield",
                                    desc: "Automated high-risk detection ensures your 'Duty of Care' is always met.",
                                    icon: <Shield className="w-5 h-5 text-emerald-600" />
                                },
                                {
                                    problem: "Problem: Crises don't stop at 5 PM.",
                                    solution: "Always-On Infrastructure",
                                    desc: "AI covers the critical night shift, ensuring safety protocols never sleep.",
                                    icon: <FileCheck className="w-5 h-5 text-emerald-600" />
                                }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: i * 0.1 }}
                                    className="group relative"
                                >
                                    {/* Chevron Shape Background */}
                                    <div className="absolute inset-0 bg-white skew-x-[-12deg] rounded-xl border border-zinc-100 shadow-[0_8px_30px_rgb(0,0,0,0.08)] group-hover:bg-emerald-50/50 group-hover:shadow-[0_8px_30px_rgb(16,185,129,0.1)] group-hover:border-emerald-200 transition-all duration-300" />

                                    <div className="relative z-10 px-8 py-5 flex items-start gap-6">
                                        <div className="mt-1 shrink-0 w-10 h-10 bg-emerald-50 rounded-full flex items-center justify-center border border-emerald-100 group-hover:scale-110 group-hover:bg-emerald-100 transition-all">
                                            {item.icon}
                                        </div>
                                        <div>
                                            <div className="text-xs font-bold text-zinc-400 mb-1 tracking-wide uppercase">{item.problem}</div>
                                            <h3 className="text-xl font-bold text-zinc-900 group-hover:text-emerald-700 transition-colors mb-2">{item.solution}</h3>
                                            <p className="text-zinc-600 text-sm leading-relaxed max-w-xl">{item.desc}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Footer Pill */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="mt-8 flex justify-end"
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-sm font-bold shadow-sm">
                                <Shield className="w-4 h-4" />
                                Set an example. Exceeds UGC Compliance Mandates.
                            </div>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
}
