
import React from 'react';

export const SocialProofSection = () => {
    return (
        <section className="h-screen w-full flex flex-col items-center justify-center bg-gradient-to-b from-[#0a1512] to-[#081210] text-white p-8 snap-start relative overflow-hidden">
            {/* Success glow effects */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/15 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-orange-500/10 rounded-full blur-[80px]" />

            {/* Grid pattern */}
            <div className="absolute inset-0 bg-grid-subtle opacity-30" />

            <div className="max-w-5xl w-full flex flex-col items-center text-center gap-12 relative z-10">

                <div className="flex flex-col gap-4">
                    <span className="inline-flex items-center justify-center gap-2 text-emerald-400/80 font-semibold tracking-wider uppercase text-xs">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                        Already In Action
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                    </span>
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight">
                        Proven Impact:<br />
                        <span className="text-emerald-300">How We Transformed Culture at Cars24.</span>
                    </h2>
                </div>

                {/* Featured Case Study Card with premium styling */}
                <div className="group w-full bg-gradient-to-br from-white/[0.05] to-transparent border border-emerald-500/20 rounded-3xl p-10 flex flex-col md:flex-row items-center gap-10 backdrop-blur-md hover:border-emerald-400/40 transition-all duration-500 relative overflow-hidden">
                    {/* Hover shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />

                    {/* Logo with glow */}
                    <div className="relative flex-shrink-0">
                        <div className="absolute inset-0 bg-orange-500/20 blur-2xl animate-pulse rounded-2xl" />
                        <div className="relative w-36 h-36 bg-gradient-to-br from-orange-500/20 to-orange-600/10 border border-orange-500/30 rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(249,115,22,0.2)]">
                            <span className="text-3xl font-black text-orange-400">CARS24</span>
                        </div>
                    </div>

                    {/* Quote */}
                    <div className="flex-1 text-left">
                        <div className="text-4xl text-orange-400/30 mb-2">"</div>
                        <p className="text-xl text-white/80 leading-relaxed italic">
                            We partnered with AhaTherapy to move from reactive damage control to proactive culture building. The visibility into team wellbeing has been transformational.
                        </p>
                        <div className="text-4xl text-orange-400/30 text-right mt-2">"</div>

                        <div className="mt-6 flex items-center gap-4 flex-wrap">
                            <span className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full text-sm font-medium flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                1,000+ Employees
                            </span>
                            <span className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-full text-sm font-medium flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                                Active Pilot
                            </span>
                        </div>
                    </div>
                </div>

                {/* Massive Impact Stats with glow */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
                    {[
                        { stat: "24%", label: "Increase in engagement", icon: "📈", color: "emerald" },
                        { stat: "3x", label: "Higher utilization vs EAP", icon: "🚀", color: "teal" },
                        { stat: "↓ 40%", label: "Reduction in attrition intent", icon: "💚", color: "cyan" }
                    ].map((item, i) => (
                        <div
                            key={i}
                            className="group relative flex flex-col gap-3 p-8 rounded-2xl glass hover:bg-white/[0.04] transition-all duration-500 overflow-hidden"
                            style={{ animationDelay: `${i * 100}ms` }}
                        >
                            {/* Glow effect on hover */}
                            <div className={`absolute inset-0 bg-gradient-to-br from-${item.color}-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                            <div className="flex items-start justify-between">
                                <span className="text-5xl md:text-6xl font-bold text-shimmer relative z-10">{item.stat}</span>
                                <span className="text-2xl opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all">{item.icon}</span>
                            </div>
                            <span className="text-sm text-zinc-500 group-hover:text-zinc-400 transition-colors relative z-10">{item.label}</span>

                            {/* Progress bar indicator */}
                            <div className="mt-auto pt-4">
                                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full bg-gradient-to-r from-${item.color}-500 to-${item.color}-400 rounded-full`}
                                        style={{ width: item.stat.includes('%') ? item.stat : '80%' }}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};
