// src/components/PortfolioGrid.tsx
"use client";
import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const projectsData = [
  {
    id: 1,
    title: 'Dashboard NOC/SOC',
    category: 'Infraestrutura',
    description: 'Monitoramento em tempo real com Zabbix e Grafana para alta disponibilidade.',
    image: 'https://via.placeholder.com/600x400?text=Dashboard+NOC',
    tags: ['Zabbix', 'Grafana', 'Linux'],
  },
  {
    id: 2,
    title: 'Automação Cloud',
    category: 'Cloud & DevOps',
    description: 'Provisionamento de infraestrutura automatizada na AWS.',
    image: 'https://via.placeholder.com/600x400?text=Cloud+AWS',
    tags: ['AWS', 'Terraform', 'Python'],
  },
];

const categories = ['Todos', 'Infraestrutura', 'Cloud & DevOps', 'Segurança'];

export default function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState('Todos');

  const filteredProjects = projectsData.filter(project =>
    activeCategory === 'Todos' ? true : project.category === activeCategory
  );

  return (
    <section className="py-20 px-4 transition-colors duration-300 overflow-hidden relative z-10">
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-8 drop-shadow-sm">Meus Projetos</h2>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${activeCategory === category
                    ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.5)]'
                    : 'bg-white dark:bg-slate-900/80 backdrop-blur-sm text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-slate-700 hover:border-blue-500/50 dark:hover:shadow-[0_0_15px_rgba(59,130,246,0.2)]'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                // AQUI ESTÁ A MÁGICA DO TECH GLOW E GLASSMORPHISM:
                // Substitua a className do motion.div do card por esta:
                className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-2xl overflow-hidden border border-gray-100 dark:border-slate-800 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_0_25px_rgba(59,130,246,0.3)] hover:border-blue-200 dark:hover:border-blue-500/50 transition-all duration-300 group"
              >

                <div className="relative h-48 w-full bg-gray-100 dark:bg-slate-800 overflow-hidden border-b border-gray-100 dark:border-slate-800">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 group-hover:opacity-80 transition-all duration-500"
                    unoptimized
                  />
                </div>

                <div className="p-6">
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-500 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, index) => (
                      <span key={index} className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 border border-transparent dark:border-blue-800/50 text-blue-600 dark:text-blue-400 text-xs font-semibold rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}