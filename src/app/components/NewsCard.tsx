import { Link } from 'react-router';
import { Clock, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';
import { NewsInterpretation } from '../data/mockNews';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { useUser } from '../context/UserContext';

interface NewsCardProps {
  news: NewsInterpretation;
}

export function NewsCard({ news }: NewsCardProps) {
  const { preferences } = useUser();
  
  const getDecisionColor = (decision: string) => {
    switch (decision) {
      case 'act': return 'bg-rose-600 hover:bg-rose-700';
      case 'monitor': return 'bg-amber-600 hover:bg-amber-700';
      case 'ignore': return 'bg-emerald-600 hover:bg-emerald-700';
      default: return 'bg-slate-600';
    }
  };

  const getDecisionIcon = (decision: string) => {
    switch (decision) {
      case 'act': return <AlertCircle className="w-3 h-3" />;
      case 'monitor': return <TrendingUp className="w-3 h-3" />;
      case 'ignore': return <CheckCircle className="w-3 h-3" />;
      default: return null;
    }
  };

  const getDecisionLabel = (decision: string) => {
    switch (decision) {
      case 'act': return 'Take Action';
      case 'monitor': return 'Monitor';
      case 'ignore': return 'Ignore';
      default: return decision;
    }
  };

  const headline = preferences.language === 'hindi' && news.hindiHeadline 
    ? news.hindiHeadline 
    : news.headline;

  const interpretation = preferences.language === 'hindi' && news.hindiShortInterpretation
    ? news.hindiShortInterpretation
    : preferences.shortMode 
      ? news.shortInterpretation 
      : news.fullInterpretation.substring(0, 200) + '...';

  return (
    <Link to={`/news/${news.id}`}>
      <Card className="p-5 hover:shadow-xl hover:border-blue-300 transition-all duration-300 cursor-pointer border border-slate-200 bg-white hover:bg-slate-50">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-lg mb-2 line-clamp-2 text-slate-900 hover:text-blue-600 transition-colors">{headline}</h3>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <span className="font-medium">{news.source}</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline">{new Date(news.publishedDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}</span>
            </div>
          </div>
          <Badge className={`${getDecisionColor(news.decision)} text-white flex items-center gap-1 shrink-0 shadow-md text-xs font-bold`}>
            {getDecisionIcon(news.decision)}
            <span className="hidden sm:inline">{getDecisionLabel(news.decision)}</span>
          </Badge>
        </div>

        <div className="mb-4">
          <div className="bg-blue-50 border-l-4 border-blue-500 p-3 rounded text-sm">
            <div className="font-bold text-blue-900 mb-1 text-xs uppercase tracking-wide">Change Framework</div>
            <div className="text-blue-800 text-xs leading-relaxed">
              <span className="font-semibold">Before:</span> {news.before.substring(0, 50)}...
            </div>
          </div>
        </div>

        <p className="text-sm text-slate-700 line-clamp-3 mb-4 leading-relaxed">
          {interpretation}
        </p>

        {preferences.demographic && (
          <div className="bg-purple-50 border border-purple-200 rounded p-3 text-xs mb-3">
            <div className="font-bold text-purple-900 mb-1 text-xs uppercase tracking-wide">Impact on you</div>
            <p className="text-purple-800 line-clamp-2 leading-relaxed">
              {news.impact[preferences.demographic].substring(0, 100)}...
            </p>
          </div>
        )}

        {news.actionDeadline && (
          <div className="mt-4 flex items-center gap-2 text-xs font-medium text-rose-600 bg-rose-50 px-3 py-2 rounded">
            <Clock className="w-4 h-4" />
            <span>Action needed by: {news.actionDeadline}</span>
          </div>
        )}
      </Card>
    </Link>
  );
}
