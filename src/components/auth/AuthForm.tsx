import { useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { useLanguageStore } from '../../store/languageStore';
import { signIn, registerWithEmail, resendVerificationEmail } from '../../services/auth';
import { Mail, Lock, User, Loader, RefreshCw } from 'lucide-react';
import { auth } from '../../config/firebase';

interface AuthFormProps {
  onSuccess: () => void;
}

export default function AuthForm({ onSuccess }: AuthFormProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [verificationSent, setVerificationSent] = useState(false);
  const { login } = useAuthStore();
  const { t } = useLanguageStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setVerificationSent(false);

    try {
      if (isLogin) {
        const user = await signIn(email, password);
        login(user.displayName || email);
        onSuccess();
      } else {
        await registerWithEmail(email, password, name);
        setVerificationSent(true);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    if (!auth.currentUser) return;
    
    try {
      setLoading(true);
      await resendVerificationEmail(auth.currentUser);
      setError('Verification email has been resent. Please check your inbox.');
    } catch (err) {
      setError('Failed to resend verification email. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md p-8 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text mb-2">
          {isLogin ? t('welcome') : t('register')}
        </h2>
        <p className="text-gray-400">
          {isLogin ? t('signInToContinue') : t('createAccount')}
        </p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
          {error}
          {verificationSent && (
            <button
              onClick={handleResendVerification}
              className="mt-2 flex items-center text-purple-400 hover:text-purple-300 transition-colors"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Resend verification email
            </button>
          )}
        </div>
      )}

      {verificationSent ? (
        <div className="text-center space-y-4">
          <p className="text-green-400">
            Please check your email to verify your account.
          </p>
          <button
            onClick={() => setIsLogin(true)}
            className="text-purple-400 hover:text-purple-300 transition-colors"
          >
            Return to login
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <div className="relative">
              <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                placeholder={t('enterName')}
                required
              />
            </div>
          )}

          <div className="relative">
            <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
              placeholder={t('enterEmail')}
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
              placeholder={t('enterPassword')}
              required
              minLength={6}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-lg text-white font-medium transition-all duration-300 flex items-center justify-center space-x-2"
          >
            {loading ? (
              <Loader className="w-5 h-5 animate-spin" />
            ) : (
              <span>{isLogin ? t('signIn') : t('register')}</span>
            )}
          </button>

          <p className="text-center text-gray-400">
            {isLogin ? t('noAccount') : t('alreadyHaveAccount')}{' '}
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setError('');
                setVerificationSent(false);
              }}
              className="text-purple-400 hover:text-purple-300 transition-colors"
            >
              {isLogin ? t('register') : t('signIn')}
            </button>
          </p>
        </form>
      )}
    </div>
  );
}