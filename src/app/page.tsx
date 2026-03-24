// src/app/page.tsx
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Certifications from '@/components/Certifications';
import PortfolioGrid from '@/components/PortfolioGrid';
import Footer from '@/components/Footer';
import ThemeToggle from '@/components/ThemeToggle';
import ParticlesBackground from '@/components/ParticlesBackground';
import CustomCursor from '@/components/CustomCursor'; // <-- Importe aqui

export default function Home() {
  return (
    // Adicionamos md:cursor-none aqui para esconder o cursor padrão apenas no PC
    <main className="relative min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300 scroll-smooth z-0 md:cursor-none">

      {/* Cursor Customizado */}
      <CustomCursor />

      {/* Fundo CyberSec animado (Aparece SÓ no Dark Mode) */}
      <div className="hidden dark:block">
        <ParticlesBackground />
      </div>

      {/* Fundo Blueprint/Grid de Arquitetura (Aparece SÓ no Light Mode) */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] dark:hidden"></div>

      <Hero />
      <About />
      <Skills />
      <Experience />
      <Certifications />
      <div id="projetos">
        <PortfolioGrid />
      </div>
      <Footer />

      <ThemeToggle />
    </main>
  );
}