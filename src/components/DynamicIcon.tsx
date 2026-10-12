import React from 'react';
import {
  Mail,
  Code,
  Code2,
  Briefcase,
  Database,
  Brain,
  TrendingUp,
  Layers,
  ExternalLink,
  FileText,
  MapPin,
  Calendar,
  Sparkles,
  Check,
  Copy,
  ArrowUpRight,
  ArrowUp,
  Search,
  Menu,
  X,
  Terminal,
  Award,
  Globe,
  Circle,
} from 'lucide-react';
import type { LucideProps } from 'lucide-react';

export const Github: React.FC<LucideProps> = ({ size = 24, color = 'currentColor', strokeWidth = 2, className, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const Linkedin: React.FC<LucideProps> = ({ size = 24, color = 'currentColor', strokeWidth = 2, className, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

interface DynamicIconProps extends LucideProps {
  name: string;
}

export const DynamicIcon: React.FC<DynamicIconProps> = ({ name, ...props }) => {
  const normalized = name.toLowerCase().trim();

  switch (normalized) {
    case 'github':
      return <Github {...props} />;
    case 'linkedin':
      return <Linkedin {...props} />;
    case 'mail':
    case 'email':
      return <Mail {...props} />;
    case 'code':
      return <Code {...props} />;
    case 'code-2':
    case 'code2':
      return <Code2 {...props} />;
    case 'briefcase':
      return <Briefcase {...props} />;
    case 'database':
      return <Database {...props} />;
    case 'brain':
      return <Brain {...props} />;
    case 'trending-up':
    case 'trendingup':
      return <TrendingUp {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'terminal':
      return <Terminal {...props} />;
    case 'award':
      return <Award {...props} />;
    case 'globe':
      return <Globe {...props} />;
    case 'file':
    case 'resume':
    case 'document':
      return <FileText {...props} />;
    case 'location':
    case 'mappin':
    case 'map-pin':
      return <MapPin {...props} />;
    case 'calendar':
      return <Calendar {...props} />;
    case 'external-link':
      return <ExternalLink {...props} />;
    case 'arrow-up-right':
      return <ArrowUpRight {...props} />;
    default:
      return <Sparkles {...props} />;
  }
};

export {
  ArrowUpRight,
  ArrowUp,
  Check,
  Copy,
  ExternalLink,
  FileText,
  MapPin,
  Calendar,
  Search,
  Menu,
  X,
  Award,
  Sparkles,
  Globe,
  Circle,
};
