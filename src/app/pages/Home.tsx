import { useState, useMemo, useEffect } from 'react';
import { Search, Filter, Settings, Zap, HelpCircle } from 'lucide-react';
import { NewsCard } from '../components/NewsCard';
import { StatsOverview } from '../components/StatsOverview';
import { InfoModal } from '../components/InfoModal';
import { NewsCharts } from '../components/NewsCharts';
import { AnimatedStats } from '../components/AnimatedStats';
import { TimelineImpact } from '../components/TimelineImpact';
import { FeaturedNewsHero } from '../components/FeaturedNewsHero';
import { InsightCards } from '../components/InsightCards';
import { mockNews } from '../data/mockNews';
import { useUser } from '../context/UserContext';
import { Link } from 'react-router';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Switch } from '../components/ui/switch';
import { DecisionType } from '../data/mockNews';
import { WelcomeSplash } from '../components/WelcomeSplash';

export function Home() {
  const { preferences, toggleShortMode } = useUser();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDecision, setFilterDecision] = useState<DecisionType | 'all'>('all');
  const [showSplash, setShowSplash] = useState(() => {
    return !localStorage.getItem('hasVisited');
  });
  const [showInfoModal, setShowInfoModal] = useState(false);

  useEffect(() => {
    if (!showSplash) {
      localStorage.setItem('hasVisited', 'true');
    }
  }, [showSplash]);

  const filteredNews = useMemo(() => {
    return mockNews.filter(news => {
      const matchesSearch = news.headline.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           news.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filterDecision === 'all' || news.decision === filterDecision;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filterDecision]);

  const demographicLabels = {
    student: '🎓 Student',
    salaried: '💼 Salaried Professional',
    business: '🏪 Business Owner',
    rural: '🌾 Rural Household'
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {showSplash && <WelcomeSplash onComplete={() => setShowSplash(false)} />}
      <InfoModal isOpen={showInfoModal} onClose={() => setShowInfoModal(false)} />
      
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-10 shadow-sm transition-all duration-300">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5">
          <div className="flex items-center justify-between mb-5">
            <div className="flex-1">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
                SamacharSense
              </h1>
              <p className="text-sm text-slate-500 font-medium mt-1">Intelligence for informed decisions</p>
            </div>
            <div className="flex gap-2 items-center">
              <Button variant="ghost" size="sm" onClick={() => setShowInfoModal(true)} className="hover:bg-blue-50">
                <HelpCircle className="w-5 h-5" />
              </Button>
              <Link to="/profile">
                <Button variant="outline" size="sm" className="gap-2 hover:bg-slate-100 border-slate-300">
                  <Settings className="w-4 h-4" />
                  <span className="hidden sm:inline">Settings</span>
                </Button>
              </Link>
            </div>
          </div>

          {/* Profile Info */}
          {preferences.demographic && (
            <div className="mb-4">
              <Badge variant="secondary" className="text-xs font-semibold bg-blue-100 text-blue-700 border-blue-300">
                {demographicLabels[preferences.demographic]}
              </Badge>
            </div>
          )}

          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              type="text"
              placeholder="Search news by topic or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white border-slate-300 focus:border-blue-500 focus:ring-blue-500"
            />
          </div>

          {/* Filters & Mode Toggle */}
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex gap-2 flex-wrap items-center">
              <Button
                variant={filterDecision === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterDecision('all')}
                className={filterDecision === 'all' ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'border-slate-300 hover:bg-slate-100'}
              >
                All
              </Button>
              <Button
                variant={filterDecision === 'act' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterDecision('act')}
                className={filterDecision === 'act' ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-md' : 'border-slate-300 hover:bg-slate-100'}
              >
                Take Action
              </Button>
              <Button
                variant={filterDecision === 'monitor' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterDecision('monitor')}
                className={filterDecision === 'monitor' ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-md' : 'border-slate-300 hover:bg-slate-100'}
              >
                Monitor
              </Button>
              <Button
                variant={filterDecision === 'ignore' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterDecision('ignore')}
                className={filterDecision === 'ignore' ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md' : 'border-slate-300 hover:bg-slate-100'}
              >
                Ignore
              </Button>
            </div>

            <div className="flex items-center gap-2 bg-slate-100 rounded-lg px-3 py-2">
              <Zap className={`w-4 h-4 transition-colors ${preferences.shortMode ? 'text-amber-500 fill-amber-500' : 'text-slate-400'}`} />
              <Switch
                checked={preferences.shortMode}
                onCheckedChange={() => toggleShortMode()}
              />
              <span className="text-xs text-slate-700 font-medium whitespace-nowrap">30s Mode</span>
            </div>
          </div>
        </div>
      </header>

      {/* Welcome Message */}
      {!preferences.demographic && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
          <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 text-white rounded-2xl p-8 shadow-xl border border-blue-400/30">
            <h2 className="text-2xl font-bold mb-3">Welcome to SamacharSense! 👋</h2>
            <p className="mb-6 text-blue-100 leading-relaxed">Get personalized news interpretations tailored to your life. Tell us about yourself to see how news affects you.</p>
            <Link to="/profile">
              <Button size="lg" className="font-semibold bg-white text-blue-600 hover:bg-blue-50 shadow-lg">
                Set Up Your Profile
              </Button>
            </Link>
          </div>
        </div>
      )}

      {/* News Feed */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Featured Article - Only show on All view */}
        {filterDecision === 'all' && <FeaturedNewsHero />}

        {/* Animated Stats - Only show on All view */}
        {filterDecision === 'all' && <AnimatedStats />}

        {/* Charts and Insights - Only show on All view */}
        {filterDecision === 'all' && <NewsCharts />}

        {/* Key Insights - Only show on All view */}
        {filterDecision === 'all' && <InsightCards />}

        {/* Timeline - Only show on All view */}
        {filterDecision === 'all' && <TimelineImpact />}

        {/* Stats Overview - Only show on All view */}
        {filterDecision === 'all' && <StatsOverview />}
        
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-900">
            {filterDecision === 'all' ? 'Latest News' : `${filterDecision.charAt(0).toUpperCase() + filterDecision.slice(1)} News`}
          </h2>
          <span className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">{filteredNews.length} articles</span>
        </div>

        <div className="space-y-4">
          {filteredNews.map(news => (
            <NewsCard key={news.id} news={news} />
          ))}
        </div>

        {filteredNews.length === 0 && (
          <div className="text-center py-16">
            <div className="mb-4 flex justify-center">
              <Filter className="w-16 h-16 text-slate-300" />
            </div>
            <p className="text-slate-500 text-lg font-medium">No news found matching your filters.</p>
            <p className="text-slate-400 text-sm mt-2">Try adjusting your search or filters</p>
          </div>
        )}
      </main>

      {/* Floating Help Button */}
      <button
        onClick={() => setShowInfoModal(true)}
        className="md:hidden fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-full shadow-xl flex items-center justify-center hover:shadow-2xl transition-all duration-300 hover:scale-110 z-20"
      >
        <HelpCircle className="w-6 h-6" />
      </button>
    </div>
  );
}