import { LucideIcon } from 'lucide-react';

export interface ProductType {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
  features: string[];
  cta: string;
  link: string;
  color: string;
}

export interface StatType {
  label: string;
  value: string;
  prefix?: string;
  suffix?: string;
}

export interface TestimonialType {
  id: number;
  quote: string;
  author: string;
  role: string;
  location: string;
  rating: number;
}
