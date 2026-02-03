'use client';

import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export function ProposalSection() {
    return (
        <section className="py-24 bg-white text-zinc-900 relative overflow-hidden flex items-center min-h-screen">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-50 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10 w-full text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-900 mb-4 md:mb-6 tracking-tight">
                        Build a <span className="text-emerald-600">Thriving Campus.</span>
                    </h2>
                    <p className="text-lg md:text-xl text-zinc-600 max-w-5xl mx-auto leading-relaxed">
                        Join the cohort of forward-thinking universities adopting the standard for student success.
                    </p>
                </motion.div>

                <div className="max-w-4xl mx-auto bg-zinc-50 border border-zinc-200 rounded-[3rem] p-10 md:p-16 relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-400 to-blue-500" />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-10 md:mb-12 relative z-10">
                        {/* Connecting Line - positioned to be behind the numbers */}
                        <div className="hidden md:block absolute top-[2.5rem] left-0 w-full h-[2px] bg-zinc-100 -z-10" />

                        {[
                            { step: "01", title: "Pilot Deployment", desc: "One month of pilot deployment for a selective set of students." },
                            { step: "02", title: "Success Review", desc: "Data-driven impact report & student feedback analysis." },
                            { step: "03", title: "Campus Rollout", desc: "Full integration across all departments." }
                        ].map((item, i) => (
                            <div key={i} className="text-left relative">
                                <span className="bg-zinc-50 pr-3 md:pr-4 text-5xl md:text-6xl font-bold text-zinc-200 mb-3 md:mb-4 font-mono inline-block">
                                    {item.step}
                                </span>
                                <h3 className="text-lg md:text-xl font-bold text-zinc-900 mb-2">{item.title}</h3>
                                <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6">
                        <a
                            href="https://calendar.app.google/FiJSiC4TykCSvUQy9"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-emerald-600 hover:bg-emerald-500 text-white px-10 py-5 rounded-full text-xl font-bold transition-all shadow-xl shadow-emerald-200 flex items-center gap-3 group"
                        >
                            Schedule Strategy Call <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </a>
                    </div>
                </div>



            </div>
        </section>
    );
}
