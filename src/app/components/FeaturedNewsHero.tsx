import { Link } from 'react-router';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { Card } from './ui/card';

export function FeaturedNewsHero() {
  return (
    <Card className="mb-8 overflow-hidden shadow-xl border-0">
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 p-8 md:p-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left side - Content */}
          <div className="text-white">
            <Badge className="bg-white/20 text-white border-white/30 mb-4">
              📰 Featured Story
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
              Education Reform Bill Passed: What It Means for You
            </h2>
            <p className="text-lg mb-6 text-blue-100 leading-relaxed">
              New education policy affects 5 million students nationwide. Here's what you need to know about implementation and timeline.
            </p>

            <div className="flex gap-3 mb-6 flex-wrap">
              <Badge className="bg-white text-blue-600 font-bold">📚 Education</Badge>
              <Badge className="bg-white/20 text-white border-white/50">🎯 Take Action</Badge>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <Link to="/news/1">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-bold shadow-lg">
                  Read Full Analysis
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>

            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                <span>Affects 15M people</span>
              </div>
              <div>Updated 2 hours ago</div>
            </div>
          </div>

          {/* Right side - Visual */}
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-white/10 to-white/5 rounded-lg border-2 border-white/20 flex items-center justify-center">
              <div className="text-center">
                <div className="text-7xl mb-4">📚</div>
                <h3 className="text-2xl font-bold mb-2">Education Reform</h3>
                <p className="text-sm text-blue-100">Historical Policy Change</p>

                {/* Stats */}
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="bg-white/10 rounded p-3">
                    <p className="text-xs text-blue-100">Students Affected</p>
                    <p className="text-2xl font-bold">5M+</p>
                  </div>
                  <div className="bg-white/10 rounded p-3">
                    <p className="text-xs text-blue-100">Implementation</p>
                    <p className="text-2xl font-bold">3 Yrs</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute inset-0 opacity-50 pointer-events-none">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
