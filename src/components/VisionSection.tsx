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
        <section className="py-20 bg-white text-zinc-900 relative overflow-hidden flex items-center min-h-screen">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-white via-zinc-50 to-white" />

            <div className="container mx-auto px-6 relative z-10 w-full max-w-5xl">

                {/* Header - matching ShiftSection */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-14"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-4 leading-tight tracking-tight whitespace-nowrap">
                        Why Campus Infrastructure <span className="text-red-600">Falls Short</span>
                    </h2>
                    <p className="text-lg text-zinc-600 max-w-xl mx-auto">
                        The system wasn't built for today's challenges
                    </p>
                </motion.div>

                {/* Chevron Cards */}
                <div className="flex flex-col gap-3">
                    {cards.map((card, i) => (
                        <motion.div
                            key={i}
                            initial={{
                                opacity: 0,
                                x: card.direction === 'left' ? -80 : 80
                            }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.5,
                                delay: 0.08 * i,
                                ease: [0.25, 0.46, 0.45, 0.94]
                            }}
                            className={`group relative flex items-center gap-4 py-6 px-6 rounded-xl transition-all duration-300 hover:scale-[1.02] ${card.direction === 'left'
                                ? 'bg-zinc-100 border-l-[6px] border-l-zinc-300 border-y border-r border-zinc-200 pr-10 mr-auto'
                                : 'bg-zinc-100 border-r-[6px] border-r-zinc-300 border-y border-l border-zinc-200 pl-10 ml-auto flex-row-reverse text-right'
                                }`}
                            style={{
                                clipPath: card.direction === 'left'
                                    ? 'polygon(0 0, 95% 0, 100% 50%, 95% 100%, 0 100%)'
                                    : 'polygon(5% 0, 100% 0, 100% 100%, 5% 100%, 0 50%)',
                                maxWidth: '75%',
                                filter: 'drop-shadow(0 20px 13px rgb(0 0 0 / 0.15)) drop-shadow(0 8px 5px rgb(0 0 0 / 0.1))'
                            }}
                        >
                            {/* Icon */}
                            <div className={`flex-shrink-0 p-3 rounded-xl bg-gradient-to-br ${card.accent} text-white shadow-md`}>
                                {card.icon}
                            </div>

                            {/* Content - matching ShiftSection font sizes */}
                            <div className={card.direction === 'right' ? 'text-right' : ''}>
                                <h3 className="text-lg font-bold text-zinc-900 mb-1 tracking-tight">
                                    {card.title}
                                </h3>
                                <p className="text-zinc-500 text-sm leading-relaxed">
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
