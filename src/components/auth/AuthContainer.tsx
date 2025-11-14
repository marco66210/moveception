import { useState } from 'react';
import AuthForm from './AuthForm';
import LanguageSelector from '../LanguageSelector';
import { Brain } from 'lucide-react';
import { useLanguageStore } from '../../store/languageStore';

export default function AuthContainer() {
  const { t } = useLanguageStore();
  const [showAuth, setShowAuth] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-black flex items-center justify-center p-4 relative">
      {/* Animated background */}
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
            <div className="w-8 h-8 bg-purple-500/10 rounded-full blur-xl" />
          </div>
        ))}
      </div>

      <div className="relative z-10 w-full max-w-md">
        {showAuth ? (
          <AuthForm onSuccess={() => setShowAuth(false)} />
        ) : (
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <Brain className="w-16 h-16 text-purple-400" />
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 text-transparent bg-clip-text mb-4">
              Moveception
            </h1>
            <p className="text-purple-300/80 text-xl mb-8">
              {t('tagline')}
            </p>
            <button
              onClick={() => setShowAuth(true)}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg text-white font-medium hover:from-purple-500 hover:to-pink-500 transition-all duration-300 transform hover:scale-105"
            >
              {t('startGame')}
            </button>
          </div>
        )}
      </div>

      <div className="absolute top-4 right-4">
        <LanguageSelector />
      </div>
    </div>
  );
}