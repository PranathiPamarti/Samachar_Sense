import { X, Lightbulb, Target, Users, Zap, Globe, Volume2 } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function InfoModal({ isOpen, onClose }: InfoModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto bg-white">
        <div className="sticky top-0 bg-white border-b p-4 flex items-center justify-between">
          <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            How SamacharSense Works
          </h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          {/* Vision */}
          <div>
            <h3 className="font-bold text-lg mb-2">Our Vision</h3>
            <p className="text-sm text-gray-700">
              Transform news consumption from <strong>information overload</strong> to <strong>actionable understanding</strong>. 
              We don't just summarize news—we interpret its meaning, context, and personal impact.
            </p>
          </div>

          {/* Formula */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-lg p-4">
            <div className="text-center font-mono text-sm mb-2">
              <strong>News = Change + Context + Impact</strong>
            </div>
            <p className="text-xs text-gray-700 text-center">
              We answer: What changed? Why does it matter? How does it affect you? What should you do?
            </p>
          </div>

          {/* Features */}
          <div>
            <h3 className="font-bold text-lg mb-3">Key Features</h3>
            <div className="space-y-3">
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                  <Target className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="font-semibold text-sm">Change Detection</div>
                  <div className="text-xs text-gray-600">See exactly what changed: Before → Now → After implications</div>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center shrink-0">
                  <Lightbulb className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <div className="font-semibold text-sm">Context Building</div>
                  <div className="text-xs text-gray-600">Get essential background in simple, jargon-free language</div>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <div className="font-semibold text-sm">Personal Impact</div>
                  <div className="text-xs text-gray-600">Learn how news affects students, professionals, businesses, and rural households</div>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center shrink-0">
                  <Target className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <div className="font-semibold text-sm">Decision Support</div>
                  <div className="text-xs text-gray-600">Know if you should Ignore, Monitor, or Take Action on each news item</div>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-lg bg-yellow-100 flex items-center justify-center shrink-0">
                  <Zap className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <div className="font-semibold text-sm">30-Second Mode</div>
                  <div className="text-xs text-gray-600">Ultra-concise explanations (≤150 words) for time-constrained users</div>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center shrink-0">
                  <Volume2 className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="font-semibold text-sm">Voice Explanations</div>
                  <div className="text-xs text-gray-600">Listen to news interpretations in your preferred language</div>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-lg bg-cyan-100 flex items-center justify-center shrink-0">
                  <Globe className="w-5 h-5 text-cyan-600" />
                </div>
                <div>
                  <div className="font-semibold text-sm">Multi-Language</div>
                  <div className="text-xs text-gray-600">Available in English and Hindi (more languages coming soon)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Decision Types */}
          <div>
            <h3 className="font-bold text-lg mb-3">Decision Classifications</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-3 p-2 rounded bg-red-50 border border-red-200">
                <div className="w-6 h-6 rounded bg-red-500 flex items-center justify-center text-white text-xs font-bold">!</div>
                <div>
                  <div className="font-semibold text-sm text-red-900">Take Action</div>
                  <div className="text-xs text-red-700">Requires your immediate attention and specific action</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-2 rounded bg-amber-50 border border-amber-200">
                <div className="w-6 h-6 rounded bg-amber-500 flex items-center justify-center text-white text-xs font-bold">↗</div>
                <div>
                  <div className="font-semibold text-sm text-amber-900">Monitor</div>
                  <div className="text-xs text-amber-700">Watch for developments that may affect you later</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-2 rounded bg-green-50 border border-green-200">
                <div className="w-6 h-6 rounded bg-green-500 flex items-center justify-center text-white text-xs font-bold">✓</div>
                <div>
                  <div className="font-semibold text-sm text-green-900">Ignore</div>
                  <div className="text-xs text-green-700">Minimal personal impact, safe to skip</div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-4 text-center">
            <p className="font-semibold mb-2">Ready to transform how you consume news?</p>
            <p className="text-sm opacity-90">Set up your profile to get personalized interpretations!</p>
          </div>
        </div>

        <div className="sticky bottom-0 bg-white border-t p-4">
          <Button onClick={onClose} className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
            Got It!
          </Button>
        </div>
      </Card>
    </div>
  );
}
