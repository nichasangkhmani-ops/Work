
import React, { useState, useRef } from 'react';
import { Play, Square, Loader2, Volume2, Globe } from 'lucide-react';
import { generateSpeech } from '../services/geminiService';
import { decodeBase64, decodeAudioData } from '../utils/audioUtils';

interface ArticleCardProps {
  title: string;
  content: string;
  lang: 'th' | 'en';
  voice: string;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ title, content, lang, voice }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);

  const stopAudio = () => {
    if (sourceRef.current) {
      sourceRef.current.stop();
      sourceRef.current = null;
    }
    setIsPlaying(false);
  };

  const handlePlay = async () => {
    if (isPlaying) {
      stopAudio();
      return;
    }

    try {
      setIsLoading(true);
      
      // Initialize AudioContext on user interaction
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({
          sampleRate: 24000,
        });
      }

      const base64Data = await generateSpeech(content, voice);
      const audioBytes = decodeBase64(base64Data);
      const audioBuffer = await decodeAudioData(audioBytes, audioContextRef.current);

      const source = audioContextRef.current.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioContextRef.current.destination);
      
      source.onended = () => {
        setIsPlaying(false);
        sourceRef.current = null;
      };

      sourceRef.current = source;
      source.start();
      setIsPlaying(true);
    } catch (error) {
      console.error("Audio Playback Error:", error);
      alert("Failed to generate speech. Check your API key or console for details.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 transition-all hover:shadow-2xl flex flex-col h-full ${lang === 'th' ? 'thai-text' : ''}`}>
      <div className="p-6 md:p-8 flex-1">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${lang === 'th' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
              {lang === 'th' ? 'Thai' : 'English'}
            </span>
            <Globe className="w-4 h-4 text-slate-400" />
          </div>
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <Volume2 className="w-4 h-4" />
            <span>Voice: {voice}</span>
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-4 text-slate-800 leading-tight">
          {title}
        </h2>
        
        <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed text-lg">
          {content.split('\n').map((para, i) => (
            <p key={i} className="mb-4">{para.trim()}</p>
          ))}
        </div>
      </div>

      <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
        <button
          onClick={handlePlay}
          disabled={isLoading}
          className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-semibold transition-all shadow-md active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${
            isPlaying 
            ? 'bg-rose-500 hover:bg-rose-600 text-white' 
            : 'bg-emerald-600 hover:bg-emerald-700 text-white'
          }`}
        >
          {isLoading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : isPlaying ? (
            <Square className="w-5 h-5 fill-current" />
          ) : (
            <Play className="w-5 h-5 fill-current" />
          )}
          <span>{isLoading ? 'Generating Audio...' : isPlaying ? 'Stop Narration' : 'Read to Me'}</span>
        </button>

        <div className="text-xs text-slate-400 font-medium">
          Powered by Gemini 2.5 Flash TTS
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;
