// src/components/Experience.tsx
"use client";

import { experienceData } from '@/data/experience';
import { motion } from 'framer-motion';

export default function Experience() {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 px-4 overflow-hidden">
      <div className="max-w-4xl mx-auto">

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Trajetória Profissional</h2>
          <p className="text-gray-600 dark:text-gray-400">Minha experiência prática resolvendo problemas reais de TI.</p>
        </motion.div>

        <div className="space-y-12">
          {experienceData.map((exp, index) => (
            <motion.div 
              key={exp.id} 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative pl-8 md:pl-0"
            >

              <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-0.5 bg-blue-200 dark:bg-blue-900 transform -translate-x-1/2"></div>
              <div className="absolute left-0 md:left-[50%] top-2 w-4 h-4 rounded-full bg-blue-600 border-4 border-white dark:border-slate-950 shadow transform md:-translate-x-1/2 z-10"></div>

              <div className={`md:w-[45%] ${index % 2 === 0 ? 'md:ml-auto md:pl-8' : 'md:mr-auto md:pr-8 text-left md:text-right'}`}>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 hover:shadow-md transition-shadow">
                  <span className="text-sm font-bold text-blue-600 dark:text-blue-400 mb-1 block">{exp.period}</span>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{exp.role}</h3>
                  <h4 className="text-md font-medium text-gray-500 dark:text-gray-400 mb-4">{exp.company}</h4>

                  <ul className={`space-y-2 text-sm text-gray-600 dark:text-gray-300 ${index % 2 === 0 ? 'text-left' : 'text-left md:text-right'}`}>
                    {exp.achievements.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 md:justify-end">
                        <span className={`text-blue-500 mt-1 ${index % 2 !== 0 ? 'md:hidden' : ''}`}>▹</span>
                        <span className={index % 2 !== 0 ? 'md:text-right w-full' : ''}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}