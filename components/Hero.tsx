import React from 'react';
import { PROFILE } from '@/data/portfolio';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import Image from 'next/image';

export const Hero = () => {
    return (
        <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 blur-[120px] opacity-20 pointer-events-none">
                <div className="aspect-square h-[500px] rounded-full bg-gradient-to-br from-rose-400 to-amber-300"></div>
            </div>
            <div className="absolute bottom-0 left-0 translate-y-24 -translate-x-24 blur-[120px] opacity-20 pointer-events-none">
                <div className="aspect-square h-[400px] rounded-full bg-gradient-to-tr from-blue-400 to-purple-300"></div>
            </div>

            <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
                <div className="flex flex-col gap-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 border border-green-100 text-green-600 text-sm font-medium w-fit">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        Disponible para trabajar
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 leading-[1.1]">
                        Hola, soy <br />
                        <span className="bg-gradient-to-r from-rose-500 to-amber-500 bg-clip-text text-transparent">
                            {PROFILE.name}
                        </span>
                    </h1>

                    <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-lg">
                        {PROFILE.role}. Estudiante de Ingeniería de Sistemas,
                        con experiencia en el desarrollo de aplicaciones web y móviles.
                    </p>

                    <div className="flex flex-wrap gap-4 mt-4">
                        <a
                            href="#contact"
                            className="px-6 py-3 rounded-full bg-slate-900 text-white font-medium hover:bg-slate-800 transition-all flex items-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                        >
                            Contáctame <ArrowRight size={18} />
                        </a>
                        <a
                            href="/cv.pdf"
                            target="_blank"
                            className="px-6 py-3 rounded-full bg-white text-slate-700 border border-slate-200 font-medium hover:border-slate-300 hover:bg-slate-50 transition-all flex items-center gap-2"
                        >
                            <Download size={18} /> Descargar CV
                        </a>
                    </div>

                    <div className="flex gap-4 mt-8 pt-8 border-t border-slate-100">
                        <a href={PROFILE.socials.github} target="_blank" className="text-slate-400 hover:text-slate-900 transition-colors"><Github size={24} /></a>
                        <a href={PROFILE.socials.linkedin} target="_blank" className="text-slate-400 hover:text-blue-600 transition-colors"><Linkedin size={24} /></a>
                        <a href={PROFILE.socials.email} className="text-slate-400 hover:text-rose-600 transition-colors"><Mail size={24} /></a>
                    </div>
                </div>

                {/* Hero Image / Illustration Placeholder */}
                <div className="relative group">
                    <div className="absolute -inset-4 bg-gradient-to-r from-rose-100 to-amber-100 rounded-[2rem] -rotate-2 group-hover:rotate-0 transition-all duration-500 opacity-50 blur-xl"></div>
                    <div className="relative aspect-square rounded-[2rem] bg-slate-100 border border-slate-200 overflow-hidden shadow-2xl">
                        {/* Using a placeholder image for now, user can replace */}
                        <div className="w-full h-full bg-slate-50 flex items-center justify-center text-slate-300">
                            <Image src={PROFILE.image} alt={PROFILE.name} width={500} height={500} />
                        </div>
                        {/* Abstract grid pattern */}
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:32px_32px]"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};
