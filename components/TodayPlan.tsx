'use client';

import { WEEK } from '@/lib/site';
import { useOpenStatus } from '@/lib/useOpenStatus';
import { ArrowRight } from './icons';

/** "Hoy jueves: Pulque 2×1 →" en la portada; lleva a apartar mesa. */
export default function TodayPlan({ className = '' }: { className?: string }) {
  const status = useOpenStatus();
  const today = status ? WEEK.find((d) => d.day === status.day) : null;
  if (!today) return null;
  return (
    <a href="/reservar?ref=hoy" className={`today ${className}`}>
      <span className="today-day">Hoy {today.name.toLowerCase()}</span>
      <span className="today-plan">{today.plan}</span>
      <ArrowRight size={14} />
    </a>
  );
}
