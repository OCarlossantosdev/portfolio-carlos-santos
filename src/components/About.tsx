// src/components/About.tsx
"use client"; // Necessário para animações

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300 px-4 overflow-hidden" id="sobre">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">

          {/* Imagem animada vindo da esquerda */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full md:w-5/12 flex justify-center"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-blue-50 dark:border-slate-800 shadow-2xl overflow-hidden">
              <Image 
                src="https://via.placeholder.com/400x400?text=Sua+Foto+Aqui" 
                alt="Carlos Santos"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          </motion.div>

          {/* Texto animado vindo da direita */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="w-full md:w-7/12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Sobre Mim
            </h2>

            <div className="space-y-4 text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              <p>
                <strong className="text-gray-900 dark:text-white font-semibold">Meu nome é Carlos Santos, tenho 21 anos. Moro no estado de MG, cidade Belo Horizonte.</strong>
              </p>
              <p>
                Sou um profissional de tecnologia apaixonado por resolver problemas complexos e garantir que sistemas críticos funcionem sem interrupções. Atualmente atuo como Analista de Infraestrutura na SouthTI, onde sou responsável pela sustentação, monitoramento e segurança de ambientes corporativos de alta demanda.
              </p>
              <p>
                Minha base técnica foi forjada nas trincheiras de operações NOC/SOC. Tenho domínio prático em ferramentas de monitoramento (Zabbix, Grafana), gestão de acessos (Active Directory, Azure AD) e segurança de redes (Fortinet, Cisco). 
              </p>
              <p>
                No entanto, entendi cedo que o futuro da infraestrutura é o código. Por isso, estou cursando <strong className="text-blue-500 font-semibold">Engenharia de Software</strong>. Meu objetivo profissional é ser a ponte entre Operações e Desenvolvimento (Cultura DevOps/DevSecOps), unindo a robustez da infraestrutura tradicional com o poder da automação e da nuvem para criar soluções seguras, escaláveis e eficientes.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-6 pt-8 border-t border-gray-100 dark:border-slate-800">
              <div>
                <span className="block text-3xl font-extrabold text-blue-600 dark:text-blue-500">15+</span>
                <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">Certificações Oficiais</span>
              </div>
              <div>
                <span className="block text-3xl font-extrabold text-blue-600 dark:text-blue-500">NOC/SOC</span>
                <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">Experiência Prática</span>
              </div>
              <div>
                <span className="block text-3xl font-extrabold text-blue-600 dark:text-blue-500">DevOps</span>
                <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">Foco de Carreira</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}