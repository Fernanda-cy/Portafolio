import React from 'react';
import { PROJECTS } from '@/data/portfolio';
import { Github, ExternalLink, Sparkles } from 'lucide-react';
import Image from 'next/image';

export const Projects = () => {
    return (
        <section id="projects" className="py-24 bg-white">
            <div className="max-w-6xl mx-auto px-6">
                <h3 className="text-3xl font-bold text-slate-900 mb-12 flex items-center gap-3">
                    <div className="p-2 bg-amber-100 rounded-lg text-amber-600">
                        <Sparkles size={24} />
                    </div>
                    Proyectos Destacados
                </h3>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {PROJECTS.map((project, index) => (
                        <div
                            key={index}
                            className="group flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300"
                        >
                            {/* Project Image Placeholder */}
                            <div className="h-48 bg-slate-100 relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-tr from-rose-50 to-slate-100 group-hover:scale-105 transition-transform duration-500"></div>
                                <div className="absolute inset-0 flex items-center justify-center text-slate-300 font-mono text-sm">
                                    <Image src={project.image} alt={project.title} width={500} height={500} />
                                </div>
                            </div>

                            <div className="p-6 flex flex-col flex-grow">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h4 className="text-xl font-bold text-slate-900 group-hover:text-rose-600 transition-colors">
                                            {project.title}
                                        </h4>
                                        <span className="text-xs font-bold text-rose-500 uppercase tracking-wider">
                                            {project.highlight}
                                        </span>
                                    </div>
                                    <div className="flex gap-2">
                                        {project.github && (
                                            <a href={project.github} target="_blank" className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-full transition-all" title="Ver código">
                                                <Github size={18} />
                                            </a>
                                        )}
                                        {project.demo && (
                                            <a href={project.demo} target="_blank" className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-full transition-all" title="Ver demo">
                                                <ExternalLink size={18} />
                                            </a>
                                        )}
                                    </div>
                                </div>

                                <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tech.map((t) => (
                                        <span key={t} className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-50 text-slate-600 border border-slate-200">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
