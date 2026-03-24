// src/components/Hero.tsx
"use client"; // Obrigatório quando usamos animações no Next.js

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-blue-50 to-white dark:from-slate-950 dark:to-slate-900 transition-colors duration-300 overflow-hidden">
      <div className="max-w-4xl mx-auto text-center">

        {/* Animação do Título */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight"
        >
          Transformando <span className="text-blue-600 dark:text-blue-500">Infraestrutura</span> em Código e Segurança.
        </motion.h1>

        {/* Animação do Subtítulo (com um pequeno atraso) */}
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-xl text-gray-600 dark:text-gray-300 mb-10 leading-relaxed max-w-2xl mx-auto"
        >
          Especialista em NOC/SOC, Cloud e DevOps. Construindo soluções escaláveis, seguras e de alta disponibilidade para ambientes corporativos críticos.
        </motion.p>

        {/* Animação dos Botões (com um atraso maior) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link href="#projetos" className="px-8 py-4 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-blue-500/30">
            Ver Projetos
          </Link>
          <Link href="#sobre" className="px-8 py-4 bg-white dark:bg-slate-800 text-gray-900 dark:text-white border border-gray-200 dark:border-slate-700 rounded-lg font-bold hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors">
            Sobre Mim
          </Link>
        </motion.div>

      </div>
    </section>
  );
}