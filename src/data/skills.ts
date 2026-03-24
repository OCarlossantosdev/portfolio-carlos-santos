// src/data/skills.ts
export interface SkillCategory {
  title: string;
  icon: string;
  skills: string[];
}

export const skillsData: SkillCategory[] = [
  {
    title: "Monitoramento & Infra",
    icon: "🖥️",
    skills: ["Zabbix", "Grafana", "Prometheus", "Active Directory", "Azure AD", "Office 365", "Windows Server", "Linux"]
  },
  {
    title: "Segurança & Redes",
    icon: "🛡️",
    skills: ["FortiGate", "Cisco Meraki", "Palo Alto", "Firewalls", "ISO 27001", "LGPD", "VPN", "Troubleshooting"]
  },
  {
    title: "Cloud & DevOps",
    icon: "☁️",
    skills: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Jenkins", "Python", "Shell Script", "PowerShell"]
  }
];