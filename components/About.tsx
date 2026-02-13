import React from 'react';
import { PROFILE } from '@/data/portfolio';
import { User } from 'lucide-react';

export const About = () => {
    return (
        <section id="about" className="py-20 bg-white">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <div className="inline-block p-3 bg-rose-50 rounded-full mb-6">
                    <User className="text-rose-500" size={32} />
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-6">Sobre mí</h3>
                <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
                    {PROFILE.bio}
                    <br /><br />
                    Soy desarrolladora Full Stack con mayor enfoque en frontend, especializada en la creación de interfaces web modernas, dinámicas y responsivas utilizando Angular, React 
                    y tecnologías como HTML, CSS y JavaScript. Me enfoco en construir experiencias de usuario claras y funcionales, integrando APIs REST y asegurando una correcta comunicación con el backend.
                    Además, cuento con experiencia en desarrollo backend con .NET y Spring Boot, trabajando con bases de datos relacionales y lógica de negocio. Me considero una persona analítica, 
                    adaptable y en constante aprendizaje.
                </p>
            </div>
        </section>
    );
};
