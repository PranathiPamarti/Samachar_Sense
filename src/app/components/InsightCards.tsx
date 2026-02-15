import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Lightbulb, TrendingUp, AlertCircle, Users } from 'lucide-react';

export function InsightCards() {
  const insights = [
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: 'Key Insight',
      description: '72% of salaried professionals will be directly affected by this policy',
      color: 'blue',
      bgIcon: '💡',
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Trend',
      description: 'Policy-related news has increased by 45% this month',
      color: 'emerald',
      bgIcon: '📊',
    },
    {
      icon: <AlertCircle className="w-6 h-6" />,
      title: 'Alert',
      description: 'Action required within 30 days for compliance',
      color: 'rose',
      bgIcon: '⚠️',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Community',
      description: '2,400+ users discussing these changes right now',
      color: 'purple',
      bgIcon: '👥',
    },
  ];

  const bgColorMap = {
    blue: 'from-blue-50 to-blue-100 border-blue-300',
    emerald: 'from-emerald-50 to-emerald-100 border-emerald-300',
    rose: 'from-rose-50 to-rose-100 border-rose-300',
    purple: 'from-purple-50 to-purple-100 border-purple-300',
  };

  const textColorMap = {
    blue: 'text-blue-900',
    emerald: 'text-emerald-900',
    rose: 'text-rose-900',
    purple: 'text-purple-900',
  };

  const badgeColorMap = {
    blue: 'bg-blue-500',
    emerald: 'bg-emerald-500',
    rose: 'bg-rose-500',
    purple: 'bg-purple-500',
  };

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-slate-900 mb-5 flex items-center gap-2">
        <span className="text-3xl">✨</span>
        Key Insights
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {insights.map((insight, index) => (
          <Card
            key={index}
            className={`bg-gradient-to-br ${bgColorMap[insight.color as keyof typeof bgColorMap]} border-2 p-5 shadow-md hover:shadow-lg transition-all hover:scale-105`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="text-3xl">{insight.bgIcon}</div>
              <Badge className={`${badgeColorMap[insight.color as keyof typeof badgeColorMap]} text-white text-xs`}>
                {insight.title}
              </Badge>
            </div>
            <p className={`text-sm leading-relaxed ${textColorMap[insight.color as keyof typeof textColorMap]}`}>
              {insight.description}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
}
