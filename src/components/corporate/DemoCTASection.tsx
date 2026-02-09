
import React from 'react';

export const DemoCTASection = () => {
    return (
        <section className="h-screen w-full relative overflow-hidden flex items-center snap-start">
            {/* Background Image with Overlay - Same as Hero */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/images/hero-bg.png"
                    alt="Happy office background"
                    className="w-full h-full object-cover blur-[2px]"
                />
            </div>

            {/* Content Container */}
            <div className="relative z-10 container mx-auto px-6 md:px-12 flex items-center justify-center h-full">

                {/* Main Card - Similar to Hero */}
                <div className="max-w-2xl bg-white/95 backdrop-blur-xl rounded-[2rem] p-10 shadow-2xl border border-white/50 text-center">

                    {/* Logo Area */}
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <img
                            src="/assets/landing/logo-new.svg"
                            alt="Aha Therapy Logo"
                            className="h-12 w-auto object-contain"
                        />
                    </div>

                    {/* Headline */}
                    <h2 className="text-3xl md:text-4xl font-bold text-teal-900 tracking-tight leading-[1.15] mb-3">
                        Your Culture is <br /><span className="text-emerald-600">Your Competitive Advantage.</span>
                    </h2>

                    {/* Subheadline */}
                    <p className="text-base text-slate-600 leading-relaxed mb-6 max-w-lg mx-auto">
                        Let's build it together :)
                    </p>

                    {/* Companies we work with */}
                    <div className="flex flex-col items-center gap-2 mb-6">
                        <span className="text-xs text-slate-400 uppercase tracking-wider font-medium">Trusted by</span>
                        <img
                            src="https://static-cdn.cars24.com/prod/cms/2026/01/22/244d7828-5929-4f98-a068-7b2113c83339blue-brand-logo.svg"
                            alt="Cars24"
                            className="h-8 w-auto opacity-80"
                        />
                    </div>

                    {/* CTA Button */}
                    <a
                        href="https://calendar.app.google/FiJSiC4TykCSvUQy9"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-10 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-lg rounded-xl shadow-lg shadow-emerald-200 hover:shadow-emerald-300 transition-all transform hover:-translate-y-1 mb-6"
                    >
                        Request a Demo →
                    </a>

                    {/* Contact info */}
                    <div className="flex flex-col items-center gap-2">
                        <p className="text-xs text-slate-400">Or reach out to us</p>
                        <div className="flex items-center gap-4 flex-wrap justify-center text-sm">
                            <a href="tel:+919911731123" className="flex items-center gap-1.5 text-slate-600 hover:text-emerald-600 transition-colors font-medium">
                                <span>📞</span>
                                <span>+91 99117 31123</span>
                            </a>
                            <span className="text-slate-300">|</span>
                            <a href="mailto:corporate@ahatherapy.com" className="flex items-center gap-1.5 text-slate-600 hover:text-emerald-600 transition-colors font-medium">
                                <span>✉️</span>
                                <span>corporate@ahatherapy.com</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
