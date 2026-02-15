import { useParams, Link, useNavigate } from 'react-router';
import { ArrowLeft, Clock, TrendingUp, AlertCircle, CheckCircle, ThumbsUp, ThumbsDown, Share2, Bookmark } from 'lucide-react';
import { mockNews } from '../data/mockNews';
import { useUser } from '../context/UserContext';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { VoicePlayer } from '../components/VoicePlayer';
import { toast } from 'sonner';

export function NewsDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { preferences } = useUser();
  const news = mockNews.find(n => n.id === id);

  if (!news) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">News not found</h2>
          <Link to="/">
            <Button>Go Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const getDecisionColor = (decision: string) => {
    switch (decision) {
      case 'act': return 'bg-rose-600';
      case 'monitor': return 'bg-amber-600';
      case 'ignore': return 'bg-emerald-600';
      default: return 'bg-slate-600';
    }
  };

  const getDecisionIcon = (decision: string) => {
    switch (decision) {
      case 'act': return <AlertCircle className="w-4 h-4" />;
      case 'monitor': return <TrendingUp className="w-4 h-4" />;
      case 'ignore': return <CheckCircle className="w-4 h-4" />;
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
      : news.fullInterpretation;

  const handleFeedback = (helpful: boolean) => {
    toast.success(helpful ? 'Thank you for your feedback! 👍' : 'Thanks! We\'ll improve. 👎');
  };

  const handleShare = () => {
    toast.success('Link copied to clipboard! 📋');
  };

  const demographicLabels = {
    student: '🎓 Students',
    salaried: '💼 Salaried Professionals',
    business: '🏪 Business Owners',
    rural: '🌾 Rural Households'
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/')}
              className="gap-2 hover:bg-slate-100"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={handleShare} className="hover:bg-slate-100">
                <Share2 className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="hover:bg-slate-100">
                <Bookmark className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 pb-20">
        {/* Title & Meta */}
        <div className="mb-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 flex-1 leading-tight">
              {headline}
            </h1>
            <Badge className={`${getDecisionColor(news.decision)} text-white flex items-center gap-2 shrink-0 px-3 py-2 shadow-md`}>
              {getDecisionIcon(news.decision)}
              <span className="font-bold text-sm">{getDecisionLabel(news.decision)}</span>
            </Badge>
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-600 mb-4 flex-wrap">
            <span className="font-medium text-slate-700">{news.source}</span>
            <span className="text-slate-400">•</span>
            <span>{new Date(news.publishedDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            <span className="text-slate-400">•</span>
            <Badge variant="outline" className="bg-blue-50 border-blue-300 text-blue-700 font-medium">{news.category}</Badge>
          </div>
          {news.actionDeadline && (
            <div className="flex items-center gap-2 text-sm text-rose-600 bg-rose-50 border border-rose-200 rounded-lg p-3 font-medium">
              <Clock className="w-5 h-5 flex-shrink-0" />
              <span>Action needed by: <strong>{news.actionDeadline}</strong></span>
            </div>
          )}
        </div>

        {/* Voice Player */}
        <div className="mb-8">
          <VoicePlayer text={interpretation} language={preferences.language} />
        </div>

        {/* Change Framework */}
        <Card className="p-6 mb-8 border-2 border-blue-300 bg-gradient-to-br from-blue-50 to-blue-100 shadow-md">
          <h2 className="text-lg font-bold text-blue-900 mb-5 flex items-center gap-2">
            <span className="text-2xl">📊</span>
            What Changed?
          </h2>
          <div className="space-y-3">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Before</div>
              <p className="text-sm text-slate-800 leading-relaxed">{news.before}</p>
            </div>
            <div className="flex justify-center">
              <div className="text-blue-600 text-2xl font-bold">↓</div>
            </div>
            <div className="bg-white rounded-lg p-4 border-2 border-blue-400 shadow-sm">
              <div className="text-xs font-bold text-blue-700 uppercase tracking-wider mb-2">Now</div>
              <p className="text-sm text-blue-900 font-semibold leading-relaxed">{news.now}</p>
            </div>
            <div className="flex justify-center">
              <div className="text-blue-600 text-2xl font-bold">↓</div>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">After (Implications)</div>
              <p className="text-sm text-slate-800 leading-relaxed">{news.after}</p>
            </div>
          </div>
        </Card>

        {/* Context */}
        <Card className="p-6 mb-8 bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-300 shadow-md">
          <h2 className="text-lg font-bold text-purple-900 mb-4 flex items-center gap-2">
            <span className="text-2xl">💡</span>
            Context & Background
          </h2>
          <p className="text-sm text-purple-900 leading-relaxed">{news.context}</p>
        </Card>

        {/* Main Interpretation */}
        <Card className="p-6 mb-8 shadow-md">
          <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            {preferences.shortMode ? (
              <>
                <span className="text-2xl">⚡</span>
                Quick Interpretation (30 seconds)
              </>
            ) : (
              <>
                <span className="text-2xl">📰</span>
                Full Interpretation
              </>
            )}
          </h2>
          <div className="prose prose-sm max-w-none text-slate-800 whitespace-pre-line leading-relaxed">
            {interpretation}
          </div>
        </Card>

        {/* Impact Analysis */}
        <Card className="p-6 mb-8 border-2 border-indigo-300 shadow-md">
          <h2 className="text-lg font-bold text-indigo-900 mb-5 flex items-center gap-2">
            <span className="text-2xl">👥</span>
            How Does This Affect Different People?
          </h2>
          <Tabs defaultValue={preferences.demographic || 'student'} className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-4 bg-slate-100">
              <TabsTrigger value="student">🎓 Students</TabsTrigger>
              <TabsTrigger value="salaried">💼 Salaried</TabsTrigger>
              <TabsTrigger value="business">🏪 Business</TabsTrigger>
              <TabsTrigger value="rural">🌾 Rural</TabsTrigger>
            </TabsList>
            {(['student', 'salaried', 'business', 'rural'] as const).map(demographic => (
              <TabsContent key={demographic} value={demographic} className="mt-4">
                <div className={`p-5 rounded-lg ${preferences.demographic === demographic ? 'bg-indigo-100 border-2 border-indigo-400 shadow-sm' : 'bg-slate-50'}`}>
                  {preferences.demographic === demographic && (
                    <div className="text-xs font-bold text-indigo-700 mb-2 uppercase tracking-wider">✨ Your Profile</div>
                  )}
                  <p className="text-sm text-slate-800 leading-relaxed">{news.impact[demographic]}</p>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </Card>

        {/* Decision Detail */}
        <Card className={`p-6 mb-8 border-2 shadow-md ${
          news.decision === 'act' ? 'bg-rose-50 border-rose-300' :
          news.decision === 'monitor' ? 'bg-amber-50 border-amber-300' :
          'bg-emerald-50 border-emerald-300'
        }`}>
          <div className="flex items-center gap-3 mb-4">
            {getDecisionIcon(news.decision)}
            <h2 className="text-lg font-bold">
              {news.decision === 'act' ? '🎯 What Should You Do?' :
               news.decision === 'monitor' ? '👀 What To Watch For?' :
               '✅ Why You Can Ignore This'}
            </h2>
          </div>
          <p className="text-sm text-slate-800 leading-relaxed">{news.decisionDetail}</p>
        </Card>

        {/* Feedback */}
        <Card className="p-6 bg-gradient-to-br from-slate-50 to-slate-100 shadow-md">
          <h3 className="font-bold mb-4 text-center text-slate-900">Was this interpretation helpful?</h3>
          <div className="flex gap-4 justify-center">
            <Button
              variant="outline"
              className="gap-2 hover:bg-emerald-100 border-slate-300 hover:border-emerald-400"
              onClick={() => handleFeedback(true)}
            >
              <ThumbsUp className="w-4 h-4" />
              Helpful
            </Button>
            <Button
              variant="outline"
              className="gap-2 hover:bg-rose-100 border-slate-300 hover:border-rose-400"
              onClick={() => handleFeedback(false)}
            >
              <ThumbsDown className="w-4 h-4" />
              Not Helpful
            </Button>
          </div>
        </Card>
      </main>
    </div>
  );
}
