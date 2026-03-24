// src/components/Footer.tsx
"use client";

import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-white dark:bg-slate-950/80 backdrop-blur-md border-t border-gray-200 dark:border-slate-800/50 transition-colors duration-300 z-10">

      {/* Linha de brilho superior (Tech Glow) */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 drop-shadow-sm">
            Pronto para elevar sua <span className="text-blue-600 dark:text-blue-400 dark:drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]">Infraestrutura?</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-10 max-w-2xl">
            Sempre aberto a novos desafios em NOC/SOC, Cloud e Engenharia de Software. Vamos conversar e construir soluções seguras e escaláveis.
          </p>

          {/* Botões Tech Glow (Sem lucide-react, usando SVG puro) */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">

            {/* Botão E-mail */}
            <a href="mailto:ocarlossantosdev@gmail.com" className="group flex items-center gap-3 px-6 py-3 bg-gray-50 dark:bg-slate-900/50 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-700 dark:text-gray-300 font-medium transition-all duration-300 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:-translate-y-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:text-blue-500 transition-colors"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              E-mail
            </a>

            {/* Botão WhatsApp */}
            <a href="https://wa.me/5531982453413" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 px-6 py-3 bg-gray-50 dark:bg-slate-900/50 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-700 dark:text-gray-300 font-medium transition-all duration-300 hover:border-green-500 dark:hover:border-green-500 hover:shadow-[0_0_15px_rgba(34,197,94,0.3)] hover:-translate-y-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:text-green-500 transition-colors"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              WhatsApp
            </a>

            {/* Botão LinkedIn */}
            <a href="https://linkedin.com/in/carlos-santos" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 px-6 py-3 bg-gray-50 dark:bg-slate-900/50 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-700 dark:text-gray-300 font-medium transition-all duration-300 hover:border-blue-600 dark:hover:border-blue-600 hover:shadow-[0_0_15px_rgba(37,99,235,0.3)] hover:-translate-y-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:text-blue-600 transition-colors"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              LinkedIn
            </a>

            {/* Botão GitHub */}
            <a href="https://github.com/carlos-santos" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 px-6 py-3 bg-gray-50 dark:bg-slate-900/50 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-700 dark:text-gray-300 font-medium transition-all duration-300 hover:border-purple-500 dark:hover:border-purple-500 hover:shadow-[0_0_15px_rgba(168,85,247,0.3)] hover:-translate-y-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:text-purple-500 transition-colors"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              GitHub
            </a>

          </div>

          {/* Copyright */}
          <div className="w-full pt-8 border-t border-gray-200 dark:border-slate-800/50 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500 dark:text-gray-500">
            <p>© {currentYear} Carlos Santos. Todos os direitos reservados.</p>
            <p className="flex items-center gap-1">
              Operando com <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse ml-1"></span> 100% Uptime
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}