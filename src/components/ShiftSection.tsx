'use client';

import { motion } from 'framer-motion';
import { Users2, Users, Home, Brain, Heart, ShieldOff } from 'lucide-react';

export function ShiftSection() {
    const cards = [
        {
            icon: <Users2 className="w-7 h-7" />,
            title: "Peer Pressure",
            text: "Constant comparison with peers is crushing their confidence and self-worth.",
            accent: "from-red-500 to-rose-600"
        },
        {
            icon: <Users className="w-7 h-7" />,
            title: "Hidden Loneliness",
            text: "Constantly connected online, but no one to talk to in real life.",
            accent: "from-indigo-500 to-blue-600"
        },
        {
            icon: <Home className="w-7 h-7" />,
            title: "Family Pressure",
            text: "Silently carrying the weight of home and finances into class.",
            accent: "from-amber-500 to-orange-600"
        },
        {
            icon: <Brain className="w-7 h-7" />,
            title: "Poor Coping Skills",
            text: "They numb stress with screens instead of processing it.",
            accent: "from-violet-500 to-purple-600"
        },
        {
            icon: <Heart className="w-7 h-7" />,
            title: "Relationship Struggles",
            text: "Breakups derail their ability to focus on academics.",
            accent: "from-pink-500 to-rose-600"
        },
        {
            icon: <ShieldOff className="w-7 h-7" />,
            title: "Fear of Being 'Weak'",
            text: "They won't ask for help — it makes them look unstable.",
            accent: "from-slate-500 to-zinc-600"
        }
    ];

    return (
        <section className="py-16 md:py-20 bg-white text-zinc-900 relative overflow-hidden flex items-center min-h-screen px-4 md:px-0">
            <div className="container mx-auto px-4 md:px-6 relative z-10 w-full max-w-6xl">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-14"
                >
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-900 mb-3 md:mb-4 leading-tight tracking-tight">
                        What is actually bothering <span className="text-emerald-600">our students?</span>
                    </h2>
                    <p className="text-base md:text-lg text-zinc-500 max-w-xl mx-auto">
                        After talking to <b className="text-zinc-700">1000+ students</b> across <b className="text-zinc-700">70 colleges</b>
                    </p>
                </motion.div>

                {/* Bento Grid - 3 columns for 6 cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {cards.map((card, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.08 * i }}
                            className="group relative bg-zinc-50 hover:bg-white border border-zinc-200/80 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:shadow-zinc-200/50 hover:border-zinc-300 min-h-[180px] flex flex-col"
                        >
                            {/* Gradient accent on hover */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${card.accent} opacity-0 group-hover:opacity-[0.03] rounded-2xl transition-opacity duration-300`} />

                            {/* Icon */}
                            <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${card.accent} text-white mb-3 shadow-md w-fit`}>
                                {card.icon}
                            </div>

                            {/* Content */}
                            <h3 className="text-lg font-bold text-zinc-900 mb-1 tracking-tight">
                                {card.title}
                            </h3>
                            <p className="text-zinc-600 text-sm leading-relaxed">
                                {card.text}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Statistic Footer */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="text-center mt-12"
                >
                    <p className="text-zinc-500 text-base">
                        Every <b className="text-red-600">55 minutes</b>, a college student in India commits suicide.
                    </p>
                </motion.div>

            </div>
        </section>
    );
}
