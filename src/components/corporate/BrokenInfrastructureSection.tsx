
'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const comparisonItems = [
    {
        id: 1,
        left: {
            title: "Silos Everywhere",
            description: "No one sees the full picture.",
        },
        right: {
            title: "One Dashboard",
            description: "See your entire workforce at a glance.",
        },
    },
    {
        id: 2,
        left: {
            title: "Always Too Late",
            description: "You hear about problems after they explode.",
        },
        right: {
            title: "Early Warnings",
            description: "Catch issues before they become crises.",
        },
    },
    {
        id: 3,
        left: {
            title: "Bleeding Talent",
            description: "Good people leave. Quietly.",
        },
        right: {
            title: "People Stay",
            description: "Build a culture worth staying for.",
        },
    },
];

export const BrokenInfrastructureSection = () => {
    const [activeId, setActiveId] = useState<number | null>(null);

    return (
        <section className="h-screen w-full relative overflow-hidden snap-start">

            {/* --- FULL GRADIENT BACKGROUND: Red → Green transition --- */}
            <div className="absolute inset-0 bg-gradient-to-r from-rose-100 via-amber-50 to-emerald-100" />

            {/* Subtle organic pattern overlay */}
            <div className="absolute inset-0 opacity-40">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,#fecaca_1px,transparent_1px),radial-gradient(circle_at_80%_50%,#bbf7d0_1px,transparent_1px)] [background-size:32px_32px]" />
            </div>

            {/* --- MAIN CONTENT --- */}
            <div className="relative z-10 h-full w-full flex flex-col">

                {/* --- TOP HEADLINE (Integrated) --- */}
                <div className="w-full pt-12 pb-6 px-12">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center"
                    >
                        <h1 className="text-4xl md:text-5xl font-black text-slate-800 tracking-tight">
                            The Infrastructure Gap
                        </h1>
                        <p className="text-slate-600 text-lg mt-2 font-medium">
                            From cultural risk to cultural asset
                        </p>
                    </motion.div>
                </div>

                {/* --- COMPARISON CARDS --- */}
                <div className="flex-1 w-full flex items-center px-8 pb-12">

                    {/* --- LEFT SIDE: What is Broken Today --- */}
                    <div className="w-1/2 h-full flex flex-col justify-center px-8">
                        <div className="relative z-10">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6 }}
                                className="mb-6"
                            >
                                <span className="text-red-500 text-sm font-semibold tracking-wide uppercase">
                                    The Reality
                                </span>
                                <h2 className="text-2xl md:text-3xl font-bold text-slate-800 tracking-tight leading-tight mt-1">
                                    What is Broken Today
                                </h2>
                            </motion.div>

                            <div className="space-y-4">
                                {comparisonItems.map((item, i) => (
                                    <motion.div
                                        key={item.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.4, delay: 0.1 * i }}
                                        onMouseEnter={() => setActiveId(item.id)}
                                        onMouseLeave={() => setActiveId(null)}
                                        className={`cursor-pointer transition-all duration-300 p-5 rounded-2xl backdrop-blur-sm border ${activeId === item.id
                                            ? 'bg-white/90 border-red-300 scale-[1.02] shadow-xl shadow-red-200/50'
                                            : activeId !== null
                                                ? 'opacity-40 bg-white/40 border-transparent'
                                                : 'bg-white/60 border-white/50 hover:bg-white/80 hover:border-red-200 hover:shadow-lg'
                                            }`}
                                    >
                                        <h4 className="font-bold text-slate-800 text-base mb-1">{item.left.title}</h4>
                                        <p className="text-slate-600 text-sm leading-relaxed">{item.left.description}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* --- CENTER CONNECTOR --- */}
                    <div className="flex flex-col items-center justify-center px-4">
                        <div className="w-1 h-48 bg-gradient-to-b from-red-300 via-amber-300 to-emerald-400 rounded-full" />
                    </div>

                    {/* --- RIGHT SIDE: The Ideal --- */}
                    <div className="w-1/2 h-full flex flex-col justify-center px-8">
                        <div className="relative z-10">
                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6 }}
                                className="mb-6"
                            >
                                <span className="text-emerald-600 text-sm font-semibold tracking-wide uppercase">
                                    The Ideal
                                </span>
                                <h2 className="text-2xl md:text-3xl font-bold text-slate-800 tracking-tight leading-tight mt-1">
                                    What Care Should Look Like
                                </h2>
                            </motion.div>

                            <div className="space-y-4">
                                {comparisonItems.map((item, i) => (
                                    <motion.div
                                        key={item.id}
                                        initial={{ opacity: 0, x: 20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.4, delay: 0.1 * i }}
                                        onMouseEnter={() => setActiveId(item.id)}
                                        onMouseLeave={() => setActiveId(null)}
                                        className={`cursor-pointer transition-all duration-300 p-5 rounded-2xl backdrop-blur-sm border ${activeId === item.id
                                            ? 'bg-white/90 border-emerald-300 scale-[1.02] shadow-xl shadow-emerald-200/50'
                                            : activeId !== null
                                                ? 'opacity-40 bg-white/40 border-transparent'
                                                : 'bg-white/60 border-white/50 hover:bg-white/80 hover:border-emerald-200 hover:shadow-lg'
                                            }`}
                                    >
                                        <h4 className="font-bold text-slate-800 text-base mb-1">{item.right.title}</h4>
                                        <p className="text-slate-600 text-sm leading-relaxed">{item.right.description}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>

            </div>

        </section>
    );
};
