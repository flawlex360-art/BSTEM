import { FlaskConical, GraduationCap, Cpu, Lightbulb, Atom, Code2 } from 'lucide-react';

export default function ServiceIcon({
  title,
  icon,
  size = 24,
}: {
  title: string;
  icon?: string;
  size?: number;
}) {
  const lower = `${title} ${icon || ''}`.toLowerCase();

  if (lower.includes('workshop') || lower.includes('chemistry') || lower.includes('🧪')) {
    return <FlaskConical size={size} />;
  }
  if (lower.includes('teacher') || lower.includes('educator') || lower.includes('training') || lower.includes('👨‍🏫')) {
    return <GraduationCap size={size} />;
  }
  if (lower.includes('electronic') || lower.includes('circuit') || lower.includes('robot') || lower.includes('⚡')) {
    return <Cpu size={size} />;
  }
  if (lower.includes('code') || lower.includes('software') || lower.includes('comput')) {
    return <Code2 size={size} />;
  }
  if (lower.includes('physics') || lower.includes('science')) {
    return <Atom size={size} />;
  }
  return <Lightbulb size={size} />;
}
