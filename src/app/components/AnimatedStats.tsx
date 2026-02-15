import { useEffect, useState } from 'react';
import { Card } from './ui/card';

interface AnimatedStatProps {
  icon: React.ReactNode;
  label: string;
  value: number;
  suffix?: string;
  color: 'blue' | 'rose' | 'amber' | 'emerald' | 'purple';
}

function AnimatedStat({ icon, label, value, suffix = '', color }: AnimatedStatProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const increment = value / 30;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(interval);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, 16);

    return () => clearInterval(interval);
  }, [value]);

  const colorClasses = {
    blue: 'from-blue-50 to-blue-100 border-blue-300',
    rose: 'from-rose-50 to-rose-100 border-rose-300',
    amber: 'from-amber-50 to-amber-100 border-amber-300',
    emerald: 'from-emerald-50 to-emerald-100 border-emerald-300',
    purple: 'from-purple-50 to-purple-100 border-purple-300',
  };

  return (
    <Card className={`bg-gradient-to-br ${colorClasses[color]} border-2 p-6 shadow-md hover:shadow-lg transition-shadow`}>
      <div className="flex items-center gap-3 mb-3">
        <div className="text-3xl">{icon}</div>
        <p className="text-sm font-semibold text-slate-700">{label}</p>
      </div>
      <div className="text-4xl font-bold text-slate-900 tracking-tight">
        {displayValue.toLocaleString()}{suffix}
      </div>
    </Card>
  );
}

export function AnimatedStats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <AnimatedStat
        icon="📰"
        label="Total Articles"
        value={35}
        color="blue"
      />
      <AnimatedStat
        icon="🚨"
        label="Take Action"
        value={8}
        color="rose"
      />
      <AnimatedStat
        icon="⏰"
        label="Monitor"
        value={15}
        color="amber"
      />
      <AnimatedStat
        icon="✅"
        label="Ignore"
        value={12}
        color="emerald"
      />
    </div>
  );
}
