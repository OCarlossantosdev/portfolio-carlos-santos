// src/data/projects.ts
export type Category = 'Desenvolvimento' | 'Infraestrutura' | 'Suporte/NOC';

export interface Project {
  id: string;
  title: string;
  description: string;
  category: Category;
  techStack: string[];
  githubUrl?: string;
  imageUrl: string;
}

export const projectsData: Project[] = [
  {
    id: '1',
    title: 'Projeto Base 1',
    description: 'Descrição temporária do projeto.',
    category: 'Desenvolvimento',
    techStack: ['Next.js', 'TypeScript'],
    imageUrl: 'https://via.placeholder.com/600x400', // Imagem temporária
  },
  {
    id: '2',
    title: 'Projeto Base 2',
    description: 'Descrição temporária do projeto.',
    category: 'Infraestrutura',
    techStack: ['AWS', 'Terraform'],
    imageUrl: 'https://via.placeholder.com/600x400',
  }
];