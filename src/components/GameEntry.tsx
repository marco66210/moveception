import { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { useLanguageStore } from '../store/languageStore';
import Game from './Game';

export default function GameEntry() {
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
    <div className="min-h-screen bg-gradient-to-b from-[#1a1a2e] to-[#16213e] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <form onSubmit={handleSubmit} className="space-y-6 bg-white/5 backdrop-blur-lg p-8 rounded-xl">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-cyan-400 mb-2">{t('welcomeTitle')}</h2>
            <p className="text-cyan-300/80">{t('enterNameToStart')}</p>
          </div>

          <div className="space-y-4">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border-2 border-cyan-500/30 rounded-lg text-white placeholder-cyan-300/50 focus:outline-none focus:border-cyan-400 transition-colors"
              placeholder={t('enterUsername')}
              required
            />

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-3 rounded-lg font-medium hover:from-cyan-400 hover:to-blue-400 transition-all duration-300"
            >
              {t('startPlaying')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}