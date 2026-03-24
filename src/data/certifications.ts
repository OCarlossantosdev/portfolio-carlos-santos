// src/data/certifications.ts
export interface Certification {
  id: string;
  name: string;
  issuer: string;
  type: 'Certificação' | 'Curso' | 'Graduação';
  status: 'Concluído' | 'Em andamento';
  imageUrl: string;
  credlyUrl?: string;
}

export const certificationsData: Certification[] = [
  {
    id: '1',
    name: 'AWS Cloud Practitioner Essentials',
    issuer: 'Amazon Web Services (AWS)',
    type: 'Certificação',
    status: 'Concluído',
    imageUrl: '/certificados/certificado-aws.jpeg', // Caminho apontando para a pasta public/certificados/
    credlyUrl: 'https://www.credly.com/badges/96902c8e-5add-4770-ab44-d34a82aef872',
  },
  {
    id: '2',
    name: 'Fortinet Certified Fundamentals in Cybersecurity',
    issuer: 'Fortinet',
    type: 'Certificação',
    status: 'Concluído',
    imageUrl: '/certificados/certificado-fort1.jpeg',
    credlyUrl: 'https://www.credly.com/badges/70660a03-a426-4e62-8475-21e2ec558580/public_url',
  },
  {
    id: '3',
    name: 'Fortinet Certified Associate in Cybersecurity',
    issuer: 'Fortinet',
    type: 'Certificação',
    status: 'Concluído',
    imageUrl: '/certificados/certificado-fort2.jpeg',
    credlyUrl: 'https://www.credly.com/badges/93d338c8-c6a2-4ce8-9a1c-bdfe2dbff093/public_url',
  },
  {
    id: '4',
    name: 'FCF - Introduction to the Threat Landscape 2.0',
    issuer: 'Fortinet',
    type: 'Curso',
    status: 'Concluído',
    imageUrl: '/certificados/certificado-fort3.png', // Adicionei a extensão .png baseada no seu anexo
    credlyUrl: 'https://www.credly.com/badges/e0e3f224-7700-4237-a863-a8a5337f3bb6/public_url',
  },
  {
    id: '5',
    name: 'Google Project Management',
    issuer: 'Coursera / Google',
    type: 'Certificação',
    status: 'Concluído',
    imageUrl: '/certificados/certificado-google-project.png',
    credlyUrl: 'https://www.coursera.org/account/accomplishments/professional-cert/certificate/EY5C3LCR2W7S',
  },
  {
    id: '6',
    name: 'Introduction to IoT and Digital Transformation',
    issuer: 'Cisco Networking Academy',
    type: 'Curso',
    status: 'Concluído',
    imageUrl: '/certificados/certificado-iot.jpeg',
    credlyUrl: 'https://www.credly.com/badges/bc48972a-7a6b-4fa0-9e5b-0481a05917b0/public_url',
  },
  {
    id: '7',
    name: 'DevOps & Agile Culture',
    issuer: 'FIAP',
    type: 'Curso',
    status: 'Concluído',
    imageUrl: '/certificados/certificado-devops-e-agile.jpeg',
    credlyUrl: 'https://on.fiap.com.br/local/nanocourses/gerar_certificado.php?chave=c09542be74f57a5b3e88896ea77ebd87&action=view',
  },
  {
    id: '8',
    name: 'Cloud Fundamentals, Administration and Solution Architect',
    issuer: 'FIAP',
    type: 'Curso',
    status: 'Concluído',
    imageUrl: '/certificados/certificado-cfas.jpeg',
    credlyUrl: 'https://on.fiap.com.br/local/nanocourses/gerar_certificado.php?chave=7c0ed7ee6ea1d8733390b1ebcc99ab3b&action=view',
  },
  {
    id: '9',
    name: 'Cybersecurity',
    issuer: 'FIAP',
    type: 'Curso',
    status: 'Concluído',
    imageUrl: '/certificados/certificado-cyber.jpeg',
    credlyUrl: 'https://on.fiap.com.br/local/nanocourses/gerar_certificado.php?chave=86c739c0ceea6d47d9a902fdd7e77c6d&action=view',
  },
  {
    id: '10',
    name: 'Gestão de Infraestrutura de TI',
    issuer: 'FIAP',
    type: 'Curso',
    status: 'Concluído',
    imageUrl: '/certificados/certificado-gestao-infra.jpeg',
    credlyUrl: 'https://on.fiap.com.br/local/nanocourses/gerar_certificado.php?chave=dfb28ff3cc2d67fea1467be042dacf93&action=view',
  },
  {
    id: '11',
    name: 'Big Data & Analytics',
    issuer: 'FIAP',
    type: 'Curso',
    status: 'Concluído',
    imageUrl: '/certificados/certificado-bigdata.jpeg',
    credlyUrl: 'https://on.fiap.com.br/local/nanocourses/gerar_certificado.php?chave=877b623ab9b18165b8a2a2fe63e1c536&action=view',
  },
  {
    id: '12',
    name: 'Data Science Foundations - Level 1',
    issuer: 'Cognitive Class / IBM',
    type: 'Curso',
    status: 'Concluído',
    imageUrl: '/certificados/certificado-data-science.png',
    credlyUrl: 'https://www.credly.com/badges/0ee0a86d-fdc7-48ea-8f3c-a53f1eaf934c',
  },
  {
    id: '13',
    name: 'Web Application Firewall (WAF)',
    issuer: 'Udemy',
    type: 'Curso',
    status: 'Concluído',
    imageUrl: '/certificados/certificado-waf.jpeg',
  },
  {
    id: '14',
    name: 'Certificação de Sistemas de Gestão da Qualidade ISO 9001',
    issuer: 'FM2S Educação e Consultoria',
    type: 'Certificação',
    status: 'Concluído',
    imageUrl: '/certificados/certificado-iso9001.jpeg',
  },
  {
    id: '15',
    name: 'Fundamentos da Gestão de Projetos',
    issuer: 'FM2S Educação e Consultoria',
    type: 'Curso',
    status: 'Concluído',
    imageUrl: '/certificados/certificado-fundamentos-gestao-projetos.jpeg',
  },
  {
    id: '16',
    name: 'Gestão e Liderança',
    issuer: 'FM2S Educação e Consultoria',
    type: 'Curso',
    status: 'Concluído',
    imageUrl: '/certificados/certificado-gestao-e-lideranca.jpeg', // Ajustei o nome para remover o "ç" (boas práticas de arquivos)
  },
  {
    id: '17',
    name: 'Engenharia de Software (Bacharelado)',
    issuer: 'Anhanguera',
    type: 'Graduação',
    status: 'Em andamento',
    imageUrl: 'https://via.placeholder.com/400x300?text=Engenharia+de+Software', // Você pode trocar por uma logo da faculdade depois
  }
];