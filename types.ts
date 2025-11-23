import { LucideIcon } from 'lucide-react';

export interface MenuItem {
  id: string;
  title: string;
  icon: LucideIcon;
  iconColor?: string;
  badge?: string; // For "New" tags
  bgGradient?: string;
}

export interface Transaction {
  id: string;
  title: string;
  amount: string;
  date: string;
  icon: LucideIcon;
}