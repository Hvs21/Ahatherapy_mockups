
'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Kinetic Typography Component ---
const KineticText = ({ text, highlightWords = [], align = 'left' }: { text: string, highlightWords?: string[], align?: 'left' | 'right' }) => {
    const words = text.split(" ");

    return (
        <div className={`flex flex-wrap gap-x-2 gap-y-1 max-w-sm ${align === 'right' ? 'justify-end text-right ml-auto' : 'justify-start text-left'}`}>
            {words.map((word, i) => {
                const isHighlight = highlightWords.some(hw => word.toLowerCase().includes(hw.toLowerCase()));
                return (
                    <motion.span
                        key={i}
                        initial={{ opacity: 0, y: 15, rotateX: 90 }}
                        animate={{ opacity: 1, y: 0, rotateX: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{
                            duration: 0.5,
                            delay: i * 0.1,
                            ease: [0.22, 1, 0.36, 1] // Custom ease
                        }}
                        className={`text-xl md:text-2xl leading-snug ${isHighlight ? 'font-black text-red-600' : 'font-semibold text-slate-800'}`}
                    >
                        {word}
                    </motion.span>
                );
            })}
        </div>
    );
};

export const EmployeeBurnoutSection = () => {
    // --- State Machine ---
    const [speakingState, setSpeakingState] = useState<'idle' | 'man' | 'woman'>('idle');

    // --- Sequencer ---
    useEffect(() => {
        const t1 = setTimeout(() => setSpeakingState('man'), 1000);
        const t2 = setTimeout(() => setSpeakingState('woman'), 6000);
        const t3 = setTimeout(() => setSpeakingState('idle'), 11000);

        return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
    }, []);

    // --- Card Animation Variants ---
    const cardVariants = {
        idle: {
            y: [0, -8, 0],
            rotate: [0, 0.5, 0],
            scale: 1,
            transition: { duration: 6, repeat: Infinity, ease: "easeInOut" }
        }
    };

    return (
        <section className="h-screen w-full flex flex-col bg-white overflow-hidden relative selection:bg-red-100 selection:text-red-900">

            {/* Main Content Area */}
            <div className="flex-1 flex w-full relative">

                {/* --- LEFT: The Scene (60%) --- */}
                <div className="w-[60%] h-full relative flex flex-col justify-center pt-20 px-16">

                    {/* Header */}
                    <div className="absolute top-8 left-12 z-20 w-full max-w-4xl">
                        <h2 className="text-4xl md:text-5xl font-black text-teal-900 tracking-tight mb-2">
                            What is bothering <span className="text-red-600">your people?</span>
                        </h2>
                        <p className="text-lg text-slate-500 font-medium max-w-2xl leading-relaxed whitespace-nowrap">
                            After talking to <span className="text-teal-900 font-bold">1000+ employees</span> across <span className="text-teal-900 font-bold">15 companies</span>.
                        </p>
                    </div>

                    {/* Background Layer */}
                    <div className="absolute inset-0 z-0 overflow-hidden">
                        <motion.div
                            initial={{ scale: 1.1 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 20, ease: "linear" }}
                            className="w-full h-full"
                        >
                            <img
                                src="/images/modern_office_background_blur.png"
                                alt="Office BG"
                                className="w-full h-full object-cover opacity-50"
                            />
                        </motion.div>
                        <div className="absolute inset-0 bg-white/60" /> {/* Lighten for blend mode */}
                        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-white/50" />
                    </div>

                    {/* Character Cards Container */}
                    <div className="relative z-10 flex items-end justify-center gap-8 w-full max-w-4xl mx-auto">

                        {/* MAN Card */}
                        <div className="relative group z-10 w-72"> {/* Ensure container width matches card */}
                            {/* Dialogue Bubble - Just above, aligned right */}
                            <div className="absolute bottom-[calc(100%+16px)] right-0 w-64 z-50 pointer-events-none">
                                <div className="bg-white p-4 rounded-2xl shadow-xl border border-slate-200 relative">
                                    <p className="text-sm italic text-slate-600 font-medium leading-relaxed">
                                        "I've been pulling 12-hour days... I feel like NOBODY even notices. <span className="text-red-500 not-italic font-bold">I'm drowning here.</span>"
                                    </p>
                                    {/* Tail pointing down-right */}
                                    <div className="absolute -bottom-2 right-8 w-4 h-4 bg-white border-r border-b border-slate-200 rotate-45" />
                                </div>
                            </div>

                            <motion.div
                                variants={cardVariants}
                                animate="idle"
                                className="relative w-full h-80 bg-white rounded-2xl shadow-xl border-[6px] border-white overflow-hidden shadow-slate-200 transition-all duration-500"
                            >
                                <img
                                    src="/images/man-v2.png"
                                    alt="Global Ops Lead"
                                    className="w-full h-full object-cover object-top scale-110 mix-blend-multiply filter contrast-125"
                                />
                                {/* Name Tag */}
                                <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm p-3 border-t border-slate-100">
                                    <p className="text-xs font-bold text-teal-900 uppercase tracking-wider">Arjun K.</p>
                                    <p className="text-[10px] text-slate-500 font-medium">Global Ops Lead</p>
                                </div>
                            </motion.div>
                        </div>

                        {/* WOMAN Card */}
                        <div className="relative group mt-12 z-0 w-72"> {/* Offset vertically, width matches card */}
                            {/* Dialogue Bubble - Just above, aligned left */}
                            <div className="absolute bottom-[calc(100%+16px)] left-0 w-64 z-50 pointer-events-none">
                                <div className="bg-white p-4 rounded-2xl shadow-xl border border-slate-200 relative">
                                    <p className="text-sm italic text-slate-600 font-medium leading-relaxed">
                                        "My manager doesn't even check in on me. <span className="text-red-500 not-italic font-bold">I'm not happy here anymore.</span>"
                                    </p>
                                    {/* Tail pointing down-left */}
                                    <div className="absolute -bottom-2 left-8 w-4 h-4 bg-white border-r border-b border-slate-200 rotate-45" />
                                </div>
                            </div>

                            <motion.div
                                variants={{ ...cardVariants, idle: { ...cardVariants.idle, transition: { ...cardVariants.idle.transition, delay: 1.5 } } }}
                                animate="idle"
                                className="relative w-72 h-80 bg-white rounded-2xl shadow-xl border-[6px] border-white overflow-hidden shadow-slate-200 transition-all duration-500"
                            >
                                <img
                                    src="/images/woman-v2.png"
                                    alt="Product Manager"
                                    className="w-full h-full object-cover object-top scale-110 mix-blend-multiply filter contrast-125"
                                />
                                {/* Name Tag */}
                                <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm p-3 border-t border-slate-100">
                                    <p className="text-xs font-bold text-teal-900 uppercase tracking-wider">Sarah M.</p>
                                    <p className="text-[10px] text-slate-500 font-medium">Product Manager</p>
                                </div>
                            </motion.div>
                        </div>

                    </div>
                </div>

                {/* --- RIGHT: The Data (40%) --- */}
                <div className="w-[40%] h-full bg-white border-l border-slate-200 flex flex-col justify-center px-12 xl:px-16 relative z-20 shadow-2xl overflow-y-auto">
                    <div className="flex flex-col gap-6 py-8 pl-4 border-l-4 border-slate-100">
                        {/* Hero Stat */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="mb-8"
                        >
                            <h3 className="text-[5rem] xl:text-[6rem] leading-none font-black text-teal-900 tracking-tighter mb-4">
                                89%
                            </h3>
                            <p className="text-xl font-bold text-teal-900 leading-tight">
                                Will <span className="text-red-600">only consider companies</span> that emphasize wellbeing for their next job.
                            </p>
                        </motion.div>

                        {/* Secondary Stats */}
                        <div className="space-y-8">
                            <motion.div
                                className="opacity-60 hover:opacity-100 transition-opacity duration-300"
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 0.8, x: 0 }}
                                transition={{ delay: 0.1, duration: 0.8 }}
                            >
                                <h3 className="text-4xl font-black text-slate-700 tracking-tight mb-2">88%</h3>
                                <p className="text-base text-slate-600 font-medium leading-snug">
                                    Value wellbeing at work <span className="text-teal-900 font-bold">as much as their salary.</span>
                                </p>
                            </motion.div>

                            <motion.div
                                className="opacity-60 hover:opacity-100 transition-opacity duration-300"
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 0.8, x: 0 }}
                                transition={{ delay: 0.2, duration: 0.8 }}
                            >
                                <h3 className="text-4xl font-black text-slate-700 tracking-tight mb-2">85%</h3>
                                <p className="text-base text-slate-600 font-medium leading-snug">
                                    Believe the employer <span className="text-teal-900 font-bold">has a responsibility</span> to help.
                                </p>
                            </motion.div>

                            <motion.div
                                className="opacity-60 hover:opacity-100 transition-opacity duration-300"
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 0.8, x: 0 }}
                                transition={{ delay: 0.3, duration: 0.8 }}
                            >
                                <h3 className="text-4xl font-black text-slate-700 tracking-tight mb-2">75%</h3>
                                <p className="text-base text-slate-600 font-medium leading-snug">
                                    Say work stress is <span className="text-red-500 font-bold">degrading their mental wellbeing.</span>
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </div>

            </div>



        </section>
    );
};
