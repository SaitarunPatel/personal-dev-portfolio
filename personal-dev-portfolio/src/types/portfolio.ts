export type ScreenId = 'hub' | 'projects' | 'resume' | 'skills' | 'contact';

export interface Coords {
  x: -1 | 0 | 1;
  y: -1 | 0 | 1;
}

export interface ProjectItem {
  id: string;
  name: string;
  category: 'ALL' | 'FRONTEND' | 'SYSTEMS' | 'TOOLS';
  weight: string;
  value: string;
  rarity: string;
  summary: string;
  enchantments: string[];
  highlights: string[];
}

export interface QuestEntry {
  id: string;
  title: string;
  faction: string;
  period: string;
  status: 'COMPLETED' | 'ACTIVE';
  objective: string;
  notes: string[];
}

export interface SkillStar {
  id: string;
  name: string;
  rank: string;
  x: number;
  y: number;
  description: string;
}

export interface ConstellationGroup {
  id: 'mage' | 'warrior' | 'thief';
  title: string;
  subtitle: string;
  color: string;
  stars: SkillStar[];
  links: [string, string][];
}

export interface MapLocation {
  id: string;
  name: string;
  region: string;
  x: number;
  y: number;
  actionLabel: string;
  url?: string;
  copyText?: string;
}