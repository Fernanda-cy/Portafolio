import React from 'react';
import { SKILLS } from '@/data/portfolio';
import { Code, Server, Database, Terminal, Cpu } from 'lucide-react';

export const Skills = () => {
    return (
        <section id="skills" className="py-24 bg-slate-50 relative overflow-hidden">
            {/* Background noise texture */}
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}></div>

            <div className="max-w-6xl mx-auto px-6 relative z-10">
                <h3 className="text-3xl font-bold text-slate-900 mb-12 flex items-center gap-3">
                    <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                        <Cpu size={24} />
                    </div>
                    Stack Tecnológico
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {SKILLS.map((skill, index) => {
                        const Icon = skill.icon || Code;
                        return (
                            <div
                                key={index}
                                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                            >
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="p-2 bg-slate-50 rounded-lg text-slate-600 group-hover:text-rose-500 group-hover:bg-rose-50 transition-colors">
                                        <Icon size={24} />
                                    </div>
                                    <h4 className="font-bold text-slate-900">{skill.category}</h4>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {skill.items.map((item) => (
                                        <span
                                            key={item}
                                            className="px-2 py-1 text-xs font-medium text-slate-600 bg-slate-50 rounded-md border border-slate-100 group-hover:border-rose-100 transition-colors"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
