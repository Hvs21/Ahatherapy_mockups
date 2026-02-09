
import React from 'react';

export const CorporateComplianceSection = () => {
    return (
        <section className="h-screen w-full flex flex-col items-center justify-center bg-zinc-950 text-white p-8 snap-start">
            <div className="max-w-5xl w-full flex flex-col gap-12">

                <div className="text-center">
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">Enterprise-Ready Security</h2>
                    <p className="text-zinc-400">Built for the most demanding compliance environments.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Compliance Cards */}
                    <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
                        <div className="text-emerald-500 font-mono text-sm mb-2">CERTIFICATIONS</div>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-emerald-500" /> SOC 1 Type 2 Report
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-emerald-500" /> ISO 27001 Certified
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-emerald-500" /> HIPAA Compliant
                            </li>
                        </ul>
                    </div>

                    <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
                        <div className="text-blue-500 font-mono text-sm mb-2">DATA SOVEREIGNTY</div>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-blue-500" /> Localized Data Centers (MCA Compliant)
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-blue-500" /> DigitalOcean BLR1 (India) Hosting
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-blue-500" /> Data Ownership Guarantee
                            </li>
                        </ul>
                    </div>

                    <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
                        <div className="text-purple-500 font-mono text-sm mb-2">ACCESS CONTROL</div>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-purple-500" /> Google SSO Integration
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-purple-500" /> Role-Based Access Control (RBAC)
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-purple-500" /> Comprehensive Audit Logs
                            </li>
                        </ul>
                    </div>

                    <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
                        <div className="text-orange-500 font-mono text-sm mb-2">INFRASTRUCTURE</div>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-orange-500" /> Horizontally Scalable (Kubernetes)
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-orange-500" /> 99.9% SLA Uptime
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-orange-500" /> Automated Daily Backups
                            </li>
                        </ul>
                    </div>
                </div>

            </div>
        </section>
    );
};
