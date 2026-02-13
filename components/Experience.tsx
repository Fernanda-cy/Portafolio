import React from 'react';
import { EXPERIENCE } from '@/data/portfolio';
import { Briefcase } from 'lucide-react';

export const Experience = () => {
    return (
        <section id="experience" className="bg-slate-50 py-24 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>

            <div className="max-w-4xl mx-auto px-6">
                <h3 className="text-3xl font-bold text-slate-900 mb-12 flex items-center gap-3">
                    <div className="p-2 bg-rose-100 rounded-lg text-rose-600">
                        <Briefcase size={24} />
                    </div>
                    Experiencia Laboral
                </h3>

                <div className="relative border-l-2 border-slate-200 ml-3 space-y-12">
                    {EXPERIENCE.map((job, index) => (
                        <div key={index} className="relative pl-8 md:pl-12 group">
                            {/* Timeline Dot */}
                            <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-white border-4 border-rose-400 group-hover:scale-125 transition-transform duration-300"></div>

                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                                <h4 className="text-xl font-bold text-slate-900 group-hover:text-rose-600 transition-colors">
                                    {job.role}
                                </h4>
                                <span className="text-sm font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full w-fit mt-2 sm:mt-0">
                                    {job.period}
                                </span>
                            </div>

                            <h5 className="text-lg font-medium text-slate-700 mb-4">
                                {job.company}
                            </h5>

                            <p className="text-slate-600 leading-relaxed bg-white p-6 rounded-2xl border border-slate-100 shadow-sm group-hover:shadow-md group-hover:border-rose-100 transition-all">
                                {job.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
