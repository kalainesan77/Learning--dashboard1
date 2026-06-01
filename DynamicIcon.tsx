'use client';
import * as Icons from 'lucide-react';

interface DynamicIconProps {
  name: string;
  size?: number;
  color?: string;
  className?: string;
}

export default function DynamicIcon({ name, size = 20, color, className }: DynamicIconProps) {
  const Icon = (Icons as Record<string, React.ComponentType<{ size?: number; color?: string; className?: string }>>)[name];
  if (!Icon) return <Icons.BookOpen size={size} color={color} className={className} />;
  return <Icon size={size} color={color} className={className} />;
}
