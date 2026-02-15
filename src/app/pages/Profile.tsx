import { useNavigate } from 'react-router';
import { ArrowLeft, User, Globe, Zap, CheckCircle } from 'lucide-react';
import { useUser } from '../context/UserContext';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Switch } from '../components/ui/switch';
import { DemographicProfile } from '../types/user';
import { toast } from 'sonner';

export function Profile() {
  const navigate = useNavigate();
  const { preferences, updateDemographic, updateLanguage, toggleShortMode } = useUser();

  const demographics: { value: DemographicProfile; label: string; icon: string; description: string }[] = [
    {
      value: 'student',
      label: 'Student',
      icon: '🎓',
      description: 'Get insights on education policies, fees, jobs, and career opportunities'
    },
    {
      value: 'salaried',
      label: 'Salaried Professional',
      icon: '💼',
      description: 'Focus on taxes, employment laws, benefits, and career developments'
    },
    {
      value: 'business',
      label: 'Business Owner',
      icon: '🏪',
      description: 'Track regulations, market changes, costs, and business policies'
    },
    {
      value: 'rural',
      label: 'Rural Household',
      icon: '🌾',
      description: 'Learn about agriculture, subsidies, MSP, and rural development'
    }
  ];

  const handleDemographicSelect = (demographic: DemographicProfile) => {
    updateDemographic(demographic);
    toast.success('Profile updated! News will be personalized for you. ✨');
  };

  const handleLanguageToggle = () => {
    const newLanguage = preferences.language === 'english' ? 'hindi' : 'english';
    updateLanguage(newLanguage);
    toast.success(`Language changed to ${newLanguage === 'hindi' ? 'Hindi' : 'English'}! 🌐`);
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
              Back to News
            </Button>
            <h1 className="font-bold text-xl text-slate-900">Settings & Preferences</h1>
            <div className="w-24" /> {/* Spacer for centering */}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        {/* Welcome Section */}
        <div className="mb-10 text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <User className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold mb-2 text-slate-900">Personalize Your Experience</h2>
          <p className="text-slate-600 font-medium">Tell us about yourself to get tailored news interpretations</p>
        </div>

        {/* Demographic Selection */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-5">
            <User className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-bold text-slate-900">Your Profile</h3>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {demographics.map((demo) => (
              <Card
                key={demo.value}
                className={`p-5 cursor-pointer transition-all duration-300 border-2 ${
                  preferences.demographic === demo.value
                    ? 'border-blue-500 bg-blue-50 shadow-lg hover:shadow-xl scale-105'
                    : 'border-slate-200 hover:border-blue-400 hover:shadow-md'
                }`}
                onClick={() => handleDemographicSelect(demo.value)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl">{demo.icon}</span>
                    <div>
                      <h4 className="font-bold text-base text-slate-900">{demo.label}</h4>
                    </div>
                  </div>
                  {preferences.demographic === demo.value && (
                    <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 animate-scale-in" />
                  )}
                </div>
                <p className="text-sm text-slate-600 ml-14 leading-relaxed">{demo.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Language Selection */}
        <Card className="p-6 mb-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Globe className="w-6 h-6 text-blue-600" />
              <div>
                <h3 className="font-bold text-slate-900">Language Preference</h3>
                <p className="text-sm text-slate-500 font-medium">
                  {preferences.language === 'english' ? 'English' : 'हिंदी (Hindi)'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-slate-100 px-3 py-2 rounded-lg">
              <span className={`text-xs font-bold ${preferences.language === 'english' ? 'text-blue-600' : 'text-slate-400'}`}>EN</span>
              <Switch
                checked={preferences.language === 'hindi'}
                onCheckedChange={() => handleLanguageToggle()}
              />
              <span className={`text-xs font-bold ${preferences.language === 'hindi' ? 'text-blue-600' : 'text-slate-400'}`}>HI</span>
            </div>
          </div>
        </Card>

        {/* Reading Mode */}
        <Card className="p-6 mb-8 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Zap className={`w-6 h-6 transition-colors ${preferences.shortMode ? 'text-amber-500 fill-amber-500' : 'text-slate-400'}`} />
              <div>
                <h3 className="font-bold text-slate-900">30-Second Quick Mode</h3>
                <p className="text-sm text-slate-500 font-medium">
                  {preferences.shortMode 
                    ? '⚡ Concise interpretations (≤150 words)'
                    : '📖 Full detailed interpretations'
                  }
                </p>
              </div>
            </div>
            <Switch
              checked={preferences.shortMode}
              onCheckedChange={() => toggleShortMode()}
            />
          </div>
        </Card>

        {/* How It Works */}
        <Card className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200 shadow-md mb-8">
          <h3 className="font-bold text-lg mb-4 text-slate-900">How SamacharSense Works</h3>
          <div className="space-y-4 text-sm">
            <div className="flex gap-4">
              <span className="text-3xl">📊</span>
              <div>
                <div className="font-bold text-slate-900">Change Detection</div>
                <div className="text-slate-700 leading-relaxed">See what changed: Before → Now → After</div>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-3xl">💡</span>
              <div>
                <div className="font-bold text-slate-900">Context Building</div>
                <div className="text-slate-700 leading-relaxed">Get background information in simple language</div>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-3xl">👥</span>
              <div>
                <div className="font-bold text-slate-900">Personal Impact</div>
                <div className="text-slate-700 leading-relaxed">Learn how news affects people like you</div>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-3xl">🎯</span>
              <div>
                <div className="font-bold text-slate-900">Decision Support</div>
                <div className="text-slate-700 leading-relaxed">Know if you should Ignore, Monitor, or Take Action</div>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-3xl">🎙️</span>
              <div>
                <div className="font-bold text-slate-900">Voice Explanations</div>
                <div className="text-slate-700 leading-relaxed">Listen to news interpretations in your language</div>
              </div>
            </div>
          </div>
        </Card>

        {/* Save Button */}
        <div className="mt-10 text-center pb-8">
          <Button
            size="lg"
            onClick={() => {
              toast.success('Preferences saved! 🎉');
              navigate('/');
            }}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold shadow-lg hover:shadow-xl transition-all"
          >
            Save & Continue
          </Button>
        </div>
      </main>
    </div>
  );
}
