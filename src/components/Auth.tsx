import { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { Brain, Sparkles } from 'lucide-react';
import LanguageSelector from './LanguageSelector';
import { useLanguageStore } from '../store/languageStore';

export default function Auth() {
  const [username, setUsername] = useState('');
  const { login } = useAuthStore();
  const { t } = useLanguageStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      login(username);
    }
  };

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-indigo-900 via-purple-900 to-black overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`,
            }}
          >
            <div className="w-8 h-8 bg-white/5 rounded-full blur-xl transform rotate-45" />
          </div>
        ))}
      </div>

      <div className="relative z-10 w-full max-w-md px-4">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Brain className="w-12 h-12 text-purple-400" />
            <Sparkles className="w-8 h-8 text-purple-400 -ml-2" />
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 text-transparent bg-clip-text mb-2">
            Moveception
          </h1>
          <p className="text-purple-300/80 text-lg">
            {t('tagline')}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative group">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border-2 border-purple-500/30 rounded-lg text-white placeholder-purple-300/50 focus:outline-none focus:border-purple-400 transition-colors"
              placeholder={t('enterUsername')}
              required
            />
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 opacity-20 blur group-hover:opacity-30 transition-opacity -z-10" />
          </div>

          <button
            type="submit"
            className="w-full relative group overflow-hidden rounded-lg"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 group-hover:from-purple-500 group-hover:to-pink-500 transition-colors" />
            <div className="relative px-4 py-3 bg-black/20 backdrop-blur-sm text-white font-medium group-hover:bg-black/10 transition-colors">
              {t('startTraining')}
            </div>
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-purple-300/60 text-sm">
            {t('instruction')}
          </p>
        </div>
      </div>

      <div className="absolute top-4 right-4">
        <LanguageSelector />
      </div>
    </div>
  );
}