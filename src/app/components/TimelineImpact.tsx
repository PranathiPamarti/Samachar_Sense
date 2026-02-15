import { Card } from './ui/card';

export function TimelineImpact() {
  const milestones = [
    {
      date: 'Feb 2024',
      title: 'Policy Announcement',
      description: 'Major policy changes announced',
      color: 'blue',
      status: 'completed',
    },
    {
      date: 'Mar 2024',
      title: 'Implementation Phase',
      description: 'Initial rollout and implementation begins',
      color: 'amber',
      status: 'completed',
    },
    {
      date: 'Apr 2024',
      title: 'Impact Analysis',
      description: 'First impact data and feedback collected',
      color: 'purple',
      status: 'completed',
    },
    {
      date: 'May 2024',
      title: 'Full Effects',
      description: 'Full impact on all demographics visible',
      color: 'emerald',
      status: 'current',
    },
    {
      date: 'Jun 2024',
      title: 'Long-term Monitoring',
      description: 'Ongoing assessment and fine-tuning',
      color: 'slate',
      status: 'pending',
    },
  ];

  const colorMap = {
    blue: 'from-blue-400 to-blue-600',
    amber: 'from-amber-400 to-amber-600',
    purple: 'from-purple-400 to-purple-600',
    emerald: 'from-emerald-400 to-emerald-600',
    slate: 'from-slate-400 to-slate-600',
  };

  return (
    <Card className="p-8 shadow-lg bg-gradient-to-br from-slate-50 to-slate-100 border-2 border-slate-300 mb-8">
      <h2 className="text-2xl font-bold mb-8 text-slate-900 flex items-center gap-3">
        <span className="text-3xl">📅</span>
        Policy Impact Timeline
      </h2>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-400 via-purple-400 to-emerald-400"></div>

        {/* Timeline items */}
        <div className="space-y-8">
          {milestones.map((milestone, index) => (
            <div key={index} className="pl-24 relative">
              {/* Timeline dot */}
              <div
                className={`absolute left-0 w-16 h-16 rounded-full bg-gradient-to-br ${colorMap[milestone.color as keyof typeof colorMap]} shadow-lg flex items-center justify-center text-2xl border-4 border-white`}
              >
                {index === 3 ? '⭐' : index < 3 ? '✓' : '○'}
              </div>

              {/* Card */}
              <div
                className={`p-5 rounded-lg border-2 ${
                  milestone.status === 'current'
                    ? 'bg-gradient-to-r from-emerald-50 to-blue-50 border-emerald-400 shadow-lg ring-2 ring-emerald-300'
                    : milestone.status === 'completed'
                    ? 'bg-slate-50 border-slate-300'
                    : 'bg-slate-100 border-slate-300 opacity-60'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-sm font-bold text-slate-600 uppercase tracking-wider">{milestone.date}</p>
                    <h3 className="text-lg font-bold text-slate-900">{milestone.title}</h3>
                  </div>
                  {milestone.status === 'current' && (
                    <span className="text-xs font-bold bg-emerald-500 text-white px-3 py-1 rounded-full">
                      HAPPENING NOW
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-700">{milestone.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
