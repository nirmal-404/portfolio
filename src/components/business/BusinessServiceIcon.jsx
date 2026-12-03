import React from 'react';
import { Bot, Cloud, Code2, Globe, PenTool, Workflow } from 'lucide-react';

const iconMap = {
  globe: Globe,
  code: Code2,
  pen: PenTool,
  bot: Bot,
  workflow: Workflow,
  cloud: Cloud,
};

export default function BusinessServiceIcon({ name, className = 'h-6 w-6' }) {
  const Icon = iconMap[name] || Globe;
  return <Icon className={className} aria-hidden="true" />;
}
