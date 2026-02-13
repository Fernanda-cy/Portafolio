import React from 'react';
import { PROFILE } from '@/data/portfolio';
import { Mail, ArrowRight } from 'lucide-react';

export const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-slate-900 text-white relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-rose-500/20 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                    ¿Listo para empezar un proyecto?
                </h2>
                <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
                    Estoy disponible para nuevos desafíos y colaboraciones.
                    Si tienes una idea o simplemente quieres saludar, ¡escríbeme!
                </p>

                <a
                    href={PROFILE.socials.email}
                    className="inline-flex items-center gap-3 px-8 py-4 bg-rose-600 hover:bg-rose-700 text-white rounded-full font-bold text-lg transition-all shadow-lg shadow-rose-900/50 hover:scale-105"
                >
                    <Mail /> Envíame un correo <ArrowRight />
                </a>
            </div>
        </section>
    );
};
