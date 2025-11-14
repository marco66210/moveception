import { useState } from 'react';
import { Brain } from 'lucide-react';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';
import LanguageSelector from '../LanguageSelector';
import { useLanguageStore } from '../../store/languageStore';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const { t } = useLanguageStore();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-black flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Brain className="w-12 h-12 text-purple-400" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 text-transparent bg-clip-text mb-2">
            Moveception
          </h1>
          <p className="text-purple-300/80">
            {t('tagline')}
          </p>
        </div>

        <div className="bg-black/30 backdrop-blur-xl rounded-xl p-8 shadow-xl border border-white/10">
          {isLogin ? (
            <LoginForm onToggleMode={() => setIsLogin(false)} />
          ) : (
            <RegisterForm onToggleMode={() => setIsLogin(true)} />
          )}
        </div>
      </div>

      <div className="absolute top-4 right-4">
        <LanguageSelector />
      </div>
    </div>
  );
}