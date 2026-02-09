
import React from 'react';

export const EmployeeExperienceSection = () => {
    return (
        <section className="h-screen w-full flex flex-col items-center justify-center bg-zinc-900 text-white p-8 snap-start border-y border-zinc-800">
            <div className="max-w-6xl w-full flex flex-col gap-12">

                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6">
                        Not a Directory. <span className="text-emerald-400">A Thinking Partner.</span>
                    </h2>
                    <p className="text-xl text-zinc-400">
                        We replaced the friction of "finding a therapist" with an AI-driven experience that meets employees where they are.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        {
                            title: "Instant Matching",
                            desc: "No more scrolling profiles. AI understands needs and matches with the perfect specialist in seconds.",
                            icon: "⚡️"
                        },
                        {
                            title: "Privacy First",
                            desc: "Complete anonymity. HR never sees who is using the service, only aggregated trends.",
                            icon: "🔒"
                        },
                        {
                            title: "24/7 AI Support",
                            desc: "Immediate support for anxiety/stress via our clinically-trained AI, while waiting for a human session.",
                            icon: "🤖"
                        }
                    ].map((feature, i) => (
                        <div key={i} className="p-8 rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-emerald-500/50 transition-colors">
                            <div className="text-4xl mb-6">{feature.icon}</div>
                            <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
                            <p className="text-zinc-400 leading-relaxed">{feature.desc}</p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};
