export interface Service {
  icon: 'bulb' | 'window' | 'globe' | 'shield' | 'wrench' | 'chart';
  title: string;
  desc: string;
}

export const services: Service[] = [
  {
    icon: 'bulb',
    title: 'IT Consulting & Digitalization',
    desc: 'I study your business workflows, find the bottlenecks, and draw up a realistic technology roadmap within your budget. Not just selling expensive software.',
  },
  {
    icon: 'window',
    title: 'Custom Web App Development',
    desc: 'Dashboards, POS, HRIS, booking, online stores. Built from scratch around your business processes, with team training and documentation.',
  },
  {
    icon: 'globe',
    title: 'Company Profile Website & Landing Page',
    desc: 'Fast, elegant, SEO-friendly websites that turn visitors into customers, plus WhatsApp and Google Analytics integration.',
  },
  {
    icon: 'shield',
    title: 'Legacy System Modernization',
    desc: 'Still running on Excel or outdated software? I migrate your data and workflows to a modern system without a single day of downtime.',
  },
  {
    icon: 'wrench',
    title: 'Integration & Automation',
    desc: 'Connect your existing systems: automatic WhatsApp notifications, marketplace sync, accounting exports, third-party APIs. I automate repetitive manual work.',
  },
  {
    icon: 'chart',
    title: 'Ongoing Maintenance & Support',
    desc: 'I monitor your system after handover: daily backups, security updates, and quick bug fixes. You focus on selling, I keep the system running.',
  },
];
