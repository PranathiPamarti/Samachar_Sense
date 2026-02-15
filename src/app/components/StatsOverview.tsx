import { AlertCircle, TrendingUp, CheckCircle, Newspaper } from 'lucide-react';
import { Card } from './ui/card';
import { mockNews } from '../data/mockNews';

export function StatsOverview() {
  const stats = {
    total: mockNews.length,
    act: mockNews.filter(n => n.decision === 'act').length,
    monitor: mockNews.filter(n => n.decision === 'monitor').length,
    ignore: mockNews.filter(n => n.decision === 'ignore').length,
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center gap-2 mb-2">
          <Newspaper className="w-5 h-5 text-blue-600" />
          <span className="text-xs text-blue-700 font-bold uppercase tracking-wide">Total</span>
        </div>
        <div className="text-3xl font-bold text-blue-900">{stats.total}</div>
        <p className="text-xs text-blue-600 mt-2">articles</p>
      </Card>

      <Card className="p-4 bg-gradient-to-br from-rose-50 to-rose-100 border-rose-200 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center gap-2 mb-2">
          <AlertCircle className="w-5 h-5 text-rose-600" />
          <span className="text-xs text-rose-700 font-bold uppercase tracking-wide">Action</span>
        </div>
        <div className="text-3xl font-bold text-rose-900">{stats.act}</div>
        <p className="text-xs text-rose-600 mt-2">take action</p>
      </Card>

      <Card className="p-4 bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp className="w-5 h-5 text-amber-600" />
          <span className="text-xs text-amber-700 font-bold uppercase tracking-wide">Monitor</span>
        </div>
        <div className="text-3xl font-bold text-amber-900">{stats.monitor}</div>
        <p className="text-xs text-amber-600 mt-2">monitor</p>
      </Card>

      <Card className="p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center gap-2 mb-2">
          <CheckCircle className="w-5 h-5 text-emerald-600" />
          <span className="text-xs text-emerald-700 font-bold uppercase tracking-wide">Ignore</span>
        </div>
        <div className="text-3xl font-bold text-emerald-900">{stats.ignore}</div>
        <p className="text-xs text-emerald-600 mt-2">ignore</p>
      </Card>
    </div>
  );
}
