import React from 'react';

export const CorporateHeroSection = () => {
    return (
        <section className="h-screen w-full relative overflow-hidden flex items-center">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/images/hero-bg.png"
                    alt="Happy office background"
                    className="w-full h-full object-cover blur-[2px]"
                />
            </div>

            {/* Content Container */}
            <div className="relative z-10 container mx-auto px-6 md:px-12 flex items-center h-full">

                {/* Main Card */}
                <div className="max-w-[38rem] bg-white/95 backdrop-blur-xl rounded-[2rem] p-8 shadow-2xl border border-white/50 animate-fade-in-up">

                    {/* Logo Area */}
                    <div className="flex items-center gap-3 mb-4">
                        <img
                            src="/assets/landing/logo-new.svg"
                            alt="Aha Therapy Logo"
                            className="h-14 w-auto object-contain"
                        />
                    </div>

                    {/* Headline */}
                    <h1 className="text-4xl md:text-[2.8rem] font-bold text-teal-900 tracking-tight leading-[1.1] mb-3">
                        The Operating System for <span className="text-emerald-600">Workplace Wellness.</span>
                    </h1>

                    {/* Subheadline */}
                    <p className="text-base text-slate-600 leading-relaxed mb-6 max-w-lg">
                        Turn your workplace into a high-performing wellness ecosystem.
                    </p>

                    {/* Value Props */}
                    <div className="flex flex-col gap-2 mb-8">
                        {[
                            { label: "Powered by AI", highlight: "AI" },
                            { label: "Backed by 200+ Therapists", highlight: "200+ Therapists" },
                            { label: "Strong Mental Health Policy", highlight: "Mental Health Policy" }
                        ].map((tag, i) => (
                            <div key={i} className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                <span>
                                    {tag.label.split(tag.highlight)[0]}
                                    <span className="text-emerald-700 font-bold italic">{tag.highlight}</span>
                                    {tag.label.split(tag.highlight)[1]}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* CTAs */}
                    <div className="flex gap-4">
                        <a
                            href="https://calendar.app.google/FiJSiC4TykCSvUQy9"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg shadow-emerald-200 hover:shadow-emerald-300 transition-all transform hover:-translate-y-1"
                        >
                            Request a Demo
                        </a>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400 animate-bounce">
                <span className="text-xs tracking-widest uppercase font-semibold">Scroll to explore</span>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
            </div>
        </section>
    );
};
