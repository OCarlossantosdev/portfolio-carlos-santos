// src/components/Certifications.tsx
"use client";

import { certificationsData } from '@/data/certifications';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Certifications() {
  return (
    <section className="py-20 bg-transparent transition-colors duration-300 px-4 border-t border-gray-100 dark:border-slate-800/50 overflow-hidden relative z-10">
      <div className="max-w-6xl mx-auto">

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 drop-shadow-sm">Formação & Certificações</h2>
          <p className="text-gray-600 dark:text-gray-400">Minha base acadêmica e validações técnicas oficiais.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certificationsData.map((cert, index) => (
            <motion.div 
              key={cert.id} 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              // MÁGICA DO DESIGN (Light: Soft Shadow | Dark: Tech Glow)
              className="flex flex-col bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-2xl border border-gray-100 dark:border-slate-800 overflow-hidden hover:-translate-y-2 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_0_25px_rgba(59,130,246,0.3)] hover:border-blue-200 dark:hover:border-blue-500/50 transition-all duration-300 group"
            >

              <div className="relative h-48 w-full bg-slate-50/50 dark:bg-slate-800/30 border-b border-gray-100 dark:border-slate-800 p-4 flex items-center justify-center overflow-hidden">
                {/* Efeito de brilho sutil atrás da imagem no hover */}
                <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/5 dark:group-hover:bg-blue-500/10 transition-colors duration-500"></div>

                <Image 
                  src={cert.imageUrl} 
                  alt={`Badge de ${cert.name}`}
                  fill
                  className="object-contain p-6 group-hover:scale-110 group-hover:drop-shadow-md dark:group-hover:drop-shadow-[0_0_15px_rgba(255,255,255,0.2)] transition-all duration-500 relative z-10"
                  unoptimized
                />

                {cert.status === 'Em andamento' && (
                  <span className="absolute top-3 right-3 bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-700/50 text-yellow-700 dark:text-yellow-400 text-xs font-bold px-3 py-1 rounded-full shadow-sm z-20 backdrop-blur-sm">
                    Em andamento
                  </span>
                )}
              </div>

              <div className="p-6 flex flex-col flex-grow justify-between bg-transparent">
                <div>
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2 block">
                    {cert.type}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{cert.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{cert.issuer}</p>
                </div>

                {cert.credlyUrl && cert.credlyUrl !== '#' && (
                  <div className="mt-6 pt-4 border-t border-gray-100 dark:border-slate-800/50">
                    <a 
                      href={cert.credlyUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 text-sm font-bold hover:text-blue-700 dark:hover:text-blue-300 hover:translate-x-1 transition-transform duration-300"
                    >
                      Ver Credencial Oficial <span className="text-lg leading-none">↗</span>
                    </a>
                  </div>
                )}
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}