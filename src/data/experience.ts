// src/data/experience.ts
export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  achievements: string[];
}

export const experienceData: Experience[] = [
  {
    id: '1',
    company: 'SouthTI',
    role: 'Analista de Infraestrutura',
    period: 'Out 2025 - Atual',
    achievements: [
      'Sustentação e operação de infraestrutura corporativa, garantindo alta disponibilidade de serviços de TI.',
      'Gestão avançada de acessos e identidades via Active Directory e suporte a plataformas corporativas (Office 365, SwEasy).',
      'Monitoramento e análise de redes utilizando painéis Ubiquiti, com atuação direta na mitigação de incidentes de segurança.',
      'Suporte a telefonia IP (Microsip/Planetfone) e execução de rotinas de backup e disaster recovery.'
    ],
  },
  {
    id: '3',
    company: 'Positivo Tecnologia',
    role: 'Técnico de TI (Projeto Temporário)',
    period: 'Jul 2025 - Out 2025',
    achievements: [
      'Atuação em projeto de grande porte na Cidade Administrativa de Minas Gerais.',
      'Realização de inventário completo de ativos de tecnologia, garantindo controle e padronização do ambiente.',
      'Suporte técnico focado em resolução ágil de incidentes de hardware e redes corporativas.'
    ],
  },
    {
    id: '2',
    company: 'InfraMinas Tecnologia',
    role: 'Técnico de Suporte em TI',
    period: 'Abr 2025 - Set 2025',
    achievements: [
      'Monitoramento proativo de redes e serviços utilizando Zabbix e Grafana, focando em performance e SLA.',
      'Administração de permissões via Active Directory, configuração de VPNs e suporte a sistemas Windows/Linux.',
      'Gerenciamento de incidentes via sistemas ITSM (Tiflux) e apoio na conformidade com políticas de LGPD.',
    ],
  },
  {
    id: '4',
    company: 'NEOOH',
    role: 'Auxiliar de Suporte Técnico',
    period: 'Jul 2024 - Dez 2024',
    achievements: [
      'Suporte a redes e infraestrutura de TI, incluindo roteadores e switches.',
      'Registro e acompanhamento de chamados técnicos em ferramentas ITSM.',
      'Auxílio na implementação de boas práticas de segurança da informação.'
    ],
  }
];