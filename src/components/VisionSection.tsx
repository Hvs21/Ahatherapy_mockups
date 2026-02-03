'use client';

import { motion } from 'framer-motion';
import { AlertTriangle, Network, Users, Clock, Building2, Eye } from 'lucide-react';

export function VisionSection() {
    const cards = [
        {
            icon: <AlertTriangle className="w-7 h-7" />,
            title: "Reactive, Not Proactive",
            text: "We wait for breakdowns instead of spotting warning signs.",
            accent: "from-red-500 to-rose-600",
            direction: "left"
        },
        {
            icon: <Network className="w-7 h-7" />,
            title: "Broken Information Flow",
            text: "Wardens, faculty, and counselors never share the same picture.",
            accent: "from-orange-500 to-amber-600",
            direction: "right"
        },
        {
            icon: <Users className="w-7 h-7" />,
            title: "Unscalable Ratio",
            text: "1-on-1 counseling can't serve thousands of students.",
            accent: "from-indigo-500 to-blue-600",
            direction: "left"
        },
        {
            icon: <Clock className="w-7 h-7" />,
            title: "Timing Mismatch",
            text: "Help closes at 5 PM. Anxiety peaks at midnight.",
            accent: "from-violet-500 to-purple-600",
            direction: "right"
        },
        {
            icon: <Building2 className="w-7 h-7" />,
            title: "The Stigma Barrier",
            text: "Clinical settings intimidate the students who need help most.",
            accent: "from-slate-500 to-zinc-600",
            direction: "left"
        },
        {
            icon: <Eye className="w-7 h-7" />,
            title: "Lack of Oversight",
            text: "Zero real-time visibility into campus mental health trends.",
            accent: "from-cyan-500 to-teal-600",
            direction: "right"
        }
    ];

    return (
        <section className="py-16 md:py-20 bg-white text-zinc-900 relative overflow-hidden min-h-screen px-4 md:px-0 md:flex md:items-center">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-white via-zinc-50 to-white" />

            <div className="container mx-auto px-4 md:px-6 relative z-10 w-full max-w-5xl">

                {/* Header - matching ShiftSection */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-8 md:mb-14"
                >
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-900 mb-3 md:mb-4 leading-tight tracking-tight">
                        Why Campus Infrastructure <span className="text-red-600">Falls Short</span>
                    </h2>
                    <p className="text-base md:text-lg text-zinc-600 max-w-xl mx-auto">
                        The system wasn't built for today's challenges
                    </p>
                </motion.div>

                {/* Grid of Boxes */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    {cards.map((card, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.5,
                                delay: 0.1 * i,
                                ease: "easeOut"
                            }}
                            className="bg-zinc-50 border border-zinc-200 p-6 rounded-2xl flex items-start gap-5 shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
                        >
                            {/* Icon */}
                            <div className={`flex-shrink-0 p-3.5 rounded-xl bg-gradient-to-br ${card.accent} text-white shadow-md`}>
                                {card.icon}
                            </div>

                            {/* Content */}
                            <div className="text-left">
                                <h3 className="text-lg font-bold text-zinc-900 mb-1.5 tracking-tight">
                                    {card.title}
                                </h3>
                                <p className="text-zinc-600 text-sm leading-relaxed">
                                    {card.text}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
