import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Experience } from '@/components/Experience';
import { Projects } from '@/components/Projects';
import { Skills } from '@/components/Skills';
import { Footer } from '@/components/Footer';
import { Contact } from '@/components/Contact';

export default function Home() {
  return (
    <main className="bg-white min-h-screen text-slate-800 selection:bg-rose-200 selection:text-rose-900">
      <Navbar />
      <Hero />
      <About />
      {/* <Experience /> */}
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </main>
  );
}