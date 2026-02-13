import React from 'react';
import { PROFILE } from '@/data/portfolio';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
            <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">

                <div className="text-center md:text-left">
                    <p className="font-bold text-white text-lg">{PROFILE.name}</p>
                    <p className="text-slate-500 text-sm mt-1">{PROFILE.role}</p>
                </div>

                <div className="flex gap-6">
                    <a href={PROFILE.socials.github} target="_blank" className="hover:text-white transition-colors"><Github size={20} /></a>
                    <a href={PROFILE.socials.linkedin} target="_blank" className="hover:text-white transition-colors"><Linkedin size={20} /></a>
                    <a href={PROFILE.socials.email} className="hover:text-white transition-colors"><Mail size={20} /></a>
                </div>

                <div className="text-sm text-slate-500 flex items-center gap-1">
                    Hecho con <Heart size={14} className="text-rose-500 fill-rose-500 animate-pulse" /> usando Next.js
                </div>
            </div>
        </footer>
    );
};
