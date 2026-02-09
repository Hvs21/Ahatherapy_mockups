
import React from 'react';

export const PilotProposalSection = () => {
    return (
        <section className="h-screen w-full flex flex-col items-center justify-center bg-zinc-950 text-white p-8 snap-start">
            <div className="max-w-4xl w-full flex flex-col items-center text-center gap-12">

                <h2 className="text-4xl md:text-5xl font-black tracking-tight">The Proposal</h2>

                <div className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-12 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-blue-500" />

                    <div className="flex flex-col gap-8">
                        <div className="flex flex-col gap-2">
                            <h3 className="text-2xl font-semibold">Pilot Program Structure</h3>
                            <p className="text-zinc-400">Validate the impact of AI-driven wellness with zero friction.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                            <div className="p-6 bg-zinc-950 rounded-xl border border-zinc-800">
                                <h4 className="text-lg font-medium text-emerald-400 mb-4">Pilot Scope</h4>
                                <ul className="space-y-4 text-zinc-400">
                                    <li className="flex items-center gap-3">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                        <span>Up to <strong>1,000 Employees</strong></span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                        <span>Full AI-App Access (24/7)</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                        <span>Unlimited "Thinking Partner" Sessions</span>
                                    </li>
                                </ul>
                            </div>

                            <div className="p-6 bg-zinc-950 rounded-xl border border-zinc-800">
                                <h4 className="text-lg font-medium text-blue-400 mb-4">Strategic Deliverables</h4>
                                <ul className="space-y-4 text-zinc-400">
                                    <li className="flex items-center gap-3">
                                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                        <span>Monthly "Culture Pulse" Reports</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                        <span>Proactive Risk Identification</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                        <span>Dedicated Success Manager</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div className="flex flex-col items-center gap-4 mt-4">
                            <button className="bg-white text-black hover:bg-zinc-200 transition-colors px-12 py-4 rounded-full font-bold text-lg">
                                Start Cultural Shift
                            </button>
                            <p className="text-zinc-500 text-sm">Deployment time: Less than 48 hours</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};
