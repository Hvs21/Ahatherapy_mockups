'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Chat message types
interface ChatMessage {
    id: number;
    type: 'ai' | 'user';
    text: string;
    options?: string[];
}

const chatSequence: ChatMessage[] = [
    { id: 1, type: 'ai', text: "Hey Priya! 👋 How are you doing today?" },
    { id: 2, type: 'user', text: "Not great honestly... been really stressed lately 😔" },
    { id: 3, type: 'ai', text: "I hear you. Have you been working late? How are things with your manager?" },
    { id: 4, type: 'user', text: "Yeah, late nights all week. Things are... a bit tense with my manager" },
    {
        id: 5, type: 'ai', text: "That sounds tough. I'm here for you. Would you like to:", options: [
            "📝 Check in your mood",
            "💬 Talk to a counselor",
            "🧘 Try self-help (box breathing)",
            "📢 Report to leadership (anonymous)"
        ]
    }
];

export const HeatmapFeatureSection = () => {
    const [visibleMessages, setVisibleMessages] = useState<number[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const chatContainerRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom when new messages appear
    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTo({
                top: chatContainerRef.current.scrollHeight,
                behavior: 'smooth'
            });
        }
    }, [visibleMessages]);

    useEffect(() => {
        if (currentIndex >= chatSequence.length) {
            // Reset after showing all messages
            const resetTimer = setTimeout(() => {
                setVisibleMessages([]);
                setCurrentIndex(0);
            }, 6000);
            return () => clearTimeout(resetTimer);
        }

        const delay = chatSequence[currentIndex].type === 'ai' ? 2000 : 1500;
        const timer = setTimeout(() => {
            setVisibleMessages(prev => [...prev, chatSequence[currentIndex].id]);
            setCurrentIndex(prev => prev + 1);
        }, currentIndex === 0 ? 1000 : delay);

        return () => clearTimeout(timer);
    }, [currentIndex]);

    return (
        <section className="h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-50 to-white p-12 snap-start relative overflow-hidden">

            <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                {/* Left: Interactive Phone Mockup */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative flex justify-center order-2 lg:order-1"
                >
                    {/* Phone Frame */}
                    <div className="relative w-[320px] h-[640px] bg-slate-800 rounded-[48px] p-3 shadow-2xl shadow-slate-300/50">
                        {/* Inner Screen */}
                        <div className="w-full h-full bg-emerald-600 rounded-[38px] overflow-hidden relative">
                            {/* Notch */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-7 bg-slate-800 rounded-b-2xl z-20" />

                            {/* App Content */}
                            <div className="h-full flex flex-col">

                                {/* Header */}
                                <div className="px-4 pt-9 pb-3 flex items-center justify-between">
                                    <div>
                                        <p className="text-white/70 text-sm">Good Evening,</p>
                                        <p className="text-white font-semibold text-xl italic">Priya</p>
                                    </div>
                                    <div className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center border border-white/30">
                                        <span className="text-white text-lg">👤</span>
                                    </div>
                                </div>

                                {/* Chat Area */}
                                <div className="flex-1 bg-white rounded-t-3xl p-4 overflow-hidden">
                                    {/* Chat Header */}
                                    <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-100">
                                        <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center">
                                            <span className="text-white text-base">✦</span>
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-800 text-sm">Aha Care Assistant</p>
                                            <p className="text-emerald-500 text-xs flex items-center gap-1">
                                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                                Active Now
                                            </p>
                                        </div>
                                    </div>

                                    {/* Chat Messages */}
                                    <div ref={chatContainerRef} className="space-y-3 max-h-[320px] overflow-y-auto scroll-smooth">
                                        <AnimatePresence>
                                            {chatSequence.map((msg) => (
                                                visibleMessages.includes(msg.id) && (
                                                    <motion.div
                                                        key={msg.id}
                                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                                        transition={{ duration: 0.3 }}
                                                        className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                                                    >
                                                        <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 ${msg.type === 'ai'
                                                            ? 'bg-slate-100 text-slate-700'
                                                            : 'bg-emerald-500 text-white'
                                                            }`}>
                                                            <p className="text-sm leading-relaxed">{msg.text}</p>

                                                            {/* Options */}
                                                            {msg.options && (
                                                                <div className="mt-3 space-y-2">
                                                                    {msg.options.map((option, i) => (
                                                                        <motion.button
                                                                            key={i}
                                                                            initial={{ opacity: 0, x: -10 }}
                                                                            animate={{ opacity: 1, x: 0 }}
                                                                            transition={{ delay: 0.3 + i * 0.15 }}
                                                                            className="w-full text-left bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 hover:bg-emerald-50 hover:border-emerald-300 transition-colors"
                                                                        >
                                                                            {option}
                                                                        </motion.button>
                                                                    ))}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </motion.div>
                                                )
                                            ))}
                                        </AnimatePresence>

                                        {/* Typing Indicator */}
                                        {currentIndex < chatSequence.length && currentIndex > 0 && chatSequence[currentIndex]?.type === 'ai' && (
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                className="flex justify-start"
                                            >
                                                <div className="bg-slate-100 rounded-2xl px-4 py-3 flex gap-1">
                                                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                                </div>
                                            </motion.div>
                                        )}
                                    </div>

                                    {/* Input Area */}
                                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-100">
                                        <div className="flex items-center gap-2 bg-slate-50 rounded-full px-4 py-2">
                                            <span className="text-slate-400 text-sm">Type a message...</span>
                                            <div className="ml-auto flex gap-2">
                                                <span className="text-lg">😊</span>
                                                <span className="text-emerald-500 text-lg">➤</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Right: Content */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex flex-col gap-8 order-1 lg:order-2"
                >
                    <div className="flex flex-col gap-6">
                        <span className="text-emerald-600 font-bold tracking-[0.2em] uppercase text-sm">
                            Employee Experience
                        </span>
                        <h2 className="text-4xl md:text-5xl font-black leading-[1.1] text-teal-900 tracking-tight">
                            The First Line of Defense:<br />
                            <span className="text-emerald-600">24/7 & Always Accessible</span>
                        </h2>
                    </div>

                    <p className="text-xl text-slate-500 leading-relaxed max-w-lg">
                        We bridge the gap between hesitation and help. A clinically-grounded AI companion that employees actually trust enough to open up to.
                    </p>

                    {/* Feature List */}
                    <div className="space-y-8 mt-4">
                        {[
                            {
                                icon: "👤",
                                title: "Frictionless Access",
                                description: "Zero wait times. Immediate 24/7 triage that captures distress in real-time."
                            },
                            {
                                icon: "🛡️",
                                title: "Complete Anonymity",
                                description: "A judgment-free zone. Total anonymity empowers employees to report issues early."
                            },
                            {
                                icon: "💬",
                                title: "Clinical Safety Guardrails",
                                description: "Smart risk detection. AI instantly flags high-risk language (SOS) and triggers human protocols."
                            }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                                className="flex items-start gap-5"
                            >
                                <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center flex-shrink-0">
                                    <span className="text-xl text-emerald-600">{item.icon}</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-teal-900 text-lg mb-1">{item.title}</h3>
                                    <p className="text-slate-500 text-base leading-relaxed">{item.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

            </div>
        </section>
    );
};
