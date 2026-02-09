
import React from 'react';

export const EmployerDashboardSection = () => {
    return (
        <section className="h-screen w-full flex flex-row items-center justify-center bg-zinc-950 text-white p-8 snap-start">
            <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                {/* Visual Side (Dashboard Mockup) */}
                <div className="order-2 lg:order-1 relative rounded-xl border border-zinc-800 bg-zinc-900 shadow-2xl overflow-hidden aspect-video group">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-blue-500/10 opacity-50" />

                    {/* Mockup Elements */}
                    <div className="absolute top-8 left-8 right-8 bottom-8 flex flex-col gap-4">
                        <div className="flex gap-4">
                            <div className="flex-1 bg-zinc-950 p-4 rounded-lg border border-zinc-800">
                                <div className="text-zinc-500 text-sm mb-1">Utilization Rate</div>
                                <div className="text-3xl font-bold text-emerald-400">24.8%</div>
                                <div className="text-xs text-emerald-600">↑ 12x industry avg</div>
                            </div>
                            <div className="flex-1 bg-zinc-950 p-4 rounded-lg border border-zinc-800">
                                <div className="text-zinc-500 text-sm mb-1">Sentiment Score</div>
                                <div className="text-3xl font-bold text-blue-400">7.2</div>
                                <div className="text-xs text-zinc-500">Stable (+0.4)</div>
                            </div>
                        </div>
                        <div className="flex-1 bg-zinc-950 rounded-lg border border-zinc-800 p-4 flex items-center justify-center">
                            <span className="text-zinc-600 text-sm">[Heatmap Visualization Placeholder]</span>
                        </div>
                    </div>
                </div>

                {/* Content Side */}
                <div className="order-1 lg:order-2 flex flex-col gap-8">
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
                        Shape Culture, <br />
                        <span className="text-blue-400">Proactively.</span>
                    </h2>
                    <p className="text-xl text-zinc-400">
                        Move from reactive damage control to proactive culture building. Our AI detects the subtle signals of burnout and stress across the organization *before* they become resignation letters.
                    </p>

                    <div className="space-y-6 border-t border-zinc-800 pt-8">
                        <div className="flex flex-col gap-2">
                            <h3 className="font-semibold text-white">The "Proactive" Support Loop</h3>
                            <p className="text-zinc-400 text-sm">We reach out to employees with gentle, AI-driven checks when stress markers rise.</p>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h3 className="font-semibold text-white">Culture Heatmaps</h3>
                            <p className="text-zinc-400 text-sm">See exactly which teams are thriving and which are struggling, in real-time.</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};
