import { useState } from 'react';
import { useLanguageStore } from '../store/languageStore';
import LanguageSelector from './LanguageSelector';
import Auth from './Auth';

export default function HomeScreen() {
  const [showAuth, setShowAuth] = useState(false);
  const { t } = useLanguageStore();

  if (showAuth) {
    return <Auth />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a1a2e] to-[#16213e] flex flex-col">
      {/* Logo Section */}
      <div className="flex-1 flex flex-col items-center justify-center relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          {Array.from({ length: 15 }).map((_, i) => (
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
              <div className="w-12 h-12 bg-cyan-500/10 rounded-full blur-xl" />
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="relative z-10 text-center px-4">
          <div className="mb-8">
            <h1 className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-cyan-500 to-[#16213e] text-7xl tracking-wider mb-4 transform hover:scale-105 transition-transform duration-300">
              MOVECEPTION
            </h1>
            <p className="text-cyan-300/80 text-xl">
              {t('tagline')}
            </p>
          </div>

          <button
            onClick={() => setShowAuth(true)}
            className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg overflow-hidden transition-all duration-300 hover:scale-105"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative text-white font-semibold text-lg">
              {t('startGame')}
            </span>
          </button>
        </div>
      </div>

      {/* Language Selector */}
      <div className="absolute top-4 right-4">
        <LanguageSelector />
      </div>
    </div>
  );
}