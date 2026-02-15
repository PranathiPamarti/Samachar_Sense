import { useState } from 'react';
import { Play, Pause, Volume2 } from 'lucide-react';
import { Button } from './ui/button';
import { Slider } from './ui/slider';

interface VoicePlayerProps {
  text: string;
  language: 'english' | 'hindi';
}

export function VoicePlayer({ text, language }: VoicePlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  // Simulated playback - in real app would use Web Speech API or AWS Polly
  const handlePlayPause = () => {
    if (!isPlaying) {
      setIsPlaying(true);
      // Simulate progress
      const duration = (text.split(' ').length / 150) * 60000; // 150 words per minute
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsPlaying(false);
            return 0;
          }
          return prev + (100 / (duration / 100));
        });
      }, 100);
    } else {
      setIsPlaying(false);
      setProgress(0);
    }
  };

  const estimatedDuration = Math.ceil((text.split(' ').length / 150) * 60); // seconds

  return (
    <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-lg p-4">
      <div className="flex items-center gap-3 mb-3">
        <Volume2 className="w-5 h-5 text-indigo-600" />
        <div>
          <div className="font-semibold text-sm text-indigo-900">Listen to Interpretation</div>
          <div className="text-xs text-indigo-600">
            {language === 'hindi' ? 'Hindi Voice' : 'English Voice'} • ~{estimatedDuration}s
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button
          onClick={handlePlayPause}
          size="sm"
          className="bg-indigo-600 hover:bg-indigo-700 text-white"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </Button>
        <div className="flex-1">
          <Slider
            value={[progress]}
            max={100}
            step={1}
            className="w-full"
            disabled
          />
        </div>
        <span className="text-xs text-indigo-600 font-medium min-w-[40px]">
          {Math.floor(progress)}%
        </span>
      </div>

      {isPlaying && (
        <div className="mt-2 text-xs text-indigo-600 animate-pulse">
          🎙️ Playing...
        </div>
      )}
    </div>
  );
}
