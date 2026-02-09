'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Heatmap data with department labels
const departments = ['Engineering', 'Sales', 'Product', 'Operations', 'Marketing'];
const weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
const heatmapData = [
    ['bg-emerald-200', 'bg-red-400', 'bg-emerald-300', 'bg-emerald-200', 'bg-yellow-300'],
    ['bg-emerald-300', 'bg-yellow-400', 'bg-emerald-200', 'bg-emerald-300', 'bg-emerald-200'],
    ['bg-emerald-200', 'bg-emerald-300', 'bg-yellow-300', 'bg-emerald-200', 'bg-emerald-300'],
];

export const AICompanionFeatureSection = () => {
    const [showInsight, setShowInsight] = useState(false);
    const [hoveredCell, setHoveredCell] = useState<{ row: number, col: number } | null>(null);
    const [activeTab, setActiveTab] = useState('dashboard');
    const [sessionCount, setSessionCount] = useState(0);
    const [percentChange, setPercentChange] = useState(0);

    // Animate counters on load
    useEffect(() => {
        const animateCounter = (target: number, setter: (n: number) => void, duration: number) => {
            const steps = 40;
            const increment = target / steps;
            let current = 0;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    setter(target);
                    clearInterval(timer);
                } else {
                    setter(Math.floor(current));
                }
            }, duration / steps);
            return timer;
        };

        const t1 = animateCounter(1247, setSessionCount, 1500);
        const t2 = animateCounter(18, setPercentChange, 1200);

        return () => { clearInterval(t1); clearInterval(t2); };
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => setShowInsight(true), 2500);
        return () => clearTimeout(timer);
    }, []);

    const getCellInfo = (row: number, col: number) => {
        const colors = heatmapData[row][col];
        if (colors.includes('red')) return { risk: 'High Risk', stress: '72%', color: 'text-red-500' };
        if (colors.includes('yellow')) return { risk: 'Moderate', stress: '45%', color: 'text-amber-500' };
        return { risk: 'Healthy', stress: '18%', color: 'text-emerald-500' };
    };

    return (
        <section className="h-screen w-full flex items-center justify-center bg-white p-10 snap-start relative overflow-hidden">

            <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                {/* Left: Premium Dashboard Mockup */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative order-2 lg:order-1"
                >
                    {/* Dashboard Card - Elegant & Spacious */}
                    <div className="bg-white rounded-2xl shadow-2xl shadow-slate-200/60 border border-slate-100/80 overflow-hidden">

                        {/* Dashboard Header */}
                        <div className="p-5 border-b border-slate-100">
                            <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 rounded-lg bg-emerald-500 flex items-center justify-center">
                                        <span className="text-white text-xs">✦</span>
                                    </div>
                                    <span className="text-emerald-700 font-semibold text-xs uppercase tracking-wider">AhaTherapy Admin</span>
                                </div>
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 hover:bg-white hover:border-slate-300 transition-all"
                                >
                                    Export Report
                                </motion.button>
                            </div>
                            <h3 className="text-lg font-bold text-slate-800 tracking-tight">Organization Health Overview</h3>
                            <p className="text-slate-400 text-xs mt-0.5">Welcome, HR Director · 2,450 Employees</p>

                            {/* Interactive Tabs */}
                            <div className="flex gap-2 mt-4">
                                {[
                                    { id: 'dashboard', label: 'Dashboard' },
                                    { id: 'surveys', label: 'Conduct Surveys' },
                                    { id: 'broadcast', label: 'Broadcast Message' }
                                ].map((tab) => (
                                    <motion.button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${activeTab === tab.id
                                            ? 'bg-slate-900 text-white shadow-md'
                                            : 'bg-white border border-slate-200 text-slate-500 hover:text-slate-700 hover:border-slate-300'
                                            }`}
                                    >
                                        {tab.label}
                                    </motion.button>
                                ))}
                            </div>
                        </div>

                        {/* Stats Row - Elegant */}
                        <div className="grid grid-cols-2 border-b border-slate-100">
                            <motion.div
                                className="p-5 border-r border-slate-100 group cursor-pointer hover:bg-slate-50/50 transition-colors"
                                whileHover={{ backgroundColor: 'rgba(248, 250, 252, 0.5)' }}
                            >
                                <p className="text-slate-400 text-[10px] uppercase tracking-wider font-semibold mb-1">Total Sessions</p>
                                <p className="text-3xl font-bold text-slate-800 tracking-tight">{sessionCount.toLocaleString()}</p>
                                <motion.p
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="text-emerald-500 text-xs font-medium mt-1 flex items-center gap-1"
                                >
                                    <span>↑</span> {percentChange}% vs last month
                                </motion.p>
                            </motion.div>
                            <motion.div
                                className="p-5 group cursor-pointer hover:bg-slate-50/50 transition-colors"
                                whileHover={{ backgroundColor: 'rgba(248, 250, 252, 0.5)' }}
                            >
                                <p className="text-slate-400 text-[10px] uppercase tracking-wider font-semibold mb-1">Top Concern</p>
                                <p className="text-xl font-bold text-slate-800 tracking-tight">Work-Life Balance</p>
                                <p className="text-slate-400 text-xs mt-1">Found in 52% of check-ins</p>
                            </motion.div>
                        </div>

                        {/* Heatmap Section */}
                        <div className="p-5 relative">
                            <div className="flex items-center justify-between mb-4">
                                <p className="text-slate-500 text-xs uppercase tracking-wider font-semibold">Department Stress Heatmap</p>
                                <span className="text-[10px] text-slate-400">Hover for details</span>
                            </div>

                            {/* Heatmap Grid - Premium */}
                            <div className="space-y-2">
                                {heatmapData.map((row, rowIndex) => (
                                    <div key={rowIndex} className="flex gap-2">
                                        {row.map((color, colIndex) => (
                                            <motion.div
                                                key={colIndex}
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                whileInView={{ opacity: 1, scale: 1 }}
                                                whileHover={{ scale: 1.08, zIndex: 10 }}
                                                transition={{
                                                    delay: (rowIndex * 5 + colIndex) * 0.04,
                                                    type: 'spring',
                                                    stiffness: 300
                                                }}
                                                onMouseEnter={() => setHoveredCell({ row: rowIndex, col: colIndex })}
                                                onMouseLeave={() => setHoveredCell(null)}
                                                className={`flex-1 h-11 rounded-xl ${color} cursor-pointer relative shadow-sm hover:shadow-lg transition-shadow`}
                                            >
                                                {/* Elegant Tooltip */}
                                                <AnimatePresence>
                                                    {hoveredCell?.row === rowIndex && hoveredCell?.col === colIndex && (
                                                        <motion.div
                                                            initial={{ opacity: 0, y: 8, scale: 0.9 }}
                                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                                            exit={{ opacity: 0, y: 4, scale: 0.95 }}
                                                            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                                                            className="absolute -top-16 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[11px] px-3 py-2 rounded-lg shadow-xl z-30 whitespace-nowrap"
                                                        >
                                                            <div className="font-semibold">{departments[colIndex]}</div>
                                                            <div className={`${getCellInfo(rowIndex, colIndex).color} flex items-center gap-1`}>
                                                                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                                                                {getCellInfo(rowIndex, colIndex).risk} · {getCellInfo(rowIndex, colIndex).stress}
                                                            </div>
                                                            {/* Arrow */}
                                                            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-slate-900 rotate-45" />
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </motion.div>
                                        ))}
                                    </div>
                                ))}
                            </div>

                            {/* Legend */}
                            <div className="flex items-center gap-5 mt-4 text-[11px] text-slate-500">
                                <div className="flex items-center gap-1.5">
                                    <span className="w-3 h-3 rounded-md bg-red-400" />
                                    <span>High Risk</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <span className="w-3 h-3 rounded-md bg-yellow-400" />
                                    <span>Moderate</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <span className="w-3 h-3 rounded-md bg-emerald-300" />
                                    <span>Low Risk</span>
                                </div>
                            </div>

                            {/* Insight Popup - Elegant */}
                            <AnimatePresence>
                                {showInsight && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 15, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                                        className="absolute bottom-3 right-3 w-64 bg-white rounded-xl shadow-xl border border-amber-100 p-4"
                                    >
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="text-amber-500">⚠️</span>
                                            <span className="text-amber-600 font-bold text-[10px] uppercase tracking-wider">AI Insight</span>
                                        </div>
                                        <p className="text-xs text-slate-600 leading-relaxed">
                                            "Burnout signals peaking in <span className="font-semibold text-slate-800">Engineering Team B</span>. Recommend targeted wellness workshop."
                                        </p>
                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            className="mt-3 w-full py-1.5 bg-amber-50 border border-amber-200 rounded-lg text-xs font-medium text-amber-700 hover:bg-amber-100 transition-colors"
                                        >
                                            Take Action →
                                        </motion.button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </motion.div>

                {/* Right: Content */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex flex-col gap-6 order-1 lg:order-2"
                >
                    <div className="flex flex-col gap-4">
                        <span className="text-emerald-600 font-bold tracking-[0.2em] uppercase text-sm">
                            Leadership Insights
                        </span>
                        <h2 className="text-4xl md:text-5xl font-black leading-[1.1] text-teal-900 tracking-tight">
                            The Pulse of<br />
                            <span className="text-emerald-600">Your Organization.</span>
                        </h2>
                    </div>

                    <p className="text-xl text-slate-500 leading-relaxed">
                        Eliminate the guesswork. Access real-time, anonymized insights to spot trends and deploy support <strong className="text-slate-700">before</strong> a crisis emerges.
                    </p>

                    {/* Feature List */}
                    <div className="space-y-6 mt-2">
                        {[
                            {
                                icon: "📊",
                                title: "Hyper-Local Visibility",
                                description: "Pinpoint stress hotspots by department, team, or location. Know exactly which cohorts need attention."
                            },
                            {
                                icon: "📈",
                                title: "Impact & Efficacy",
                                description: "Demonstrate the real value of your wellness initiatives. Track engagement with evidence."
                            }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 + i * 0.15, duration: 0.5 }}
                                className="flex items-start gap-5 group"
                            >
                                <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-100 transition-colors">
                                    <span className="text-xl">{item.icon}</span>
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
