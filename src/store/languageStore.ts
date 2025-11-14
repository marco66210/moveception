import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Language = 'en' | 'fr';

interface Translations {
  [key: string]: {
    [key: string]: string;
  };
}

const translations: Translations = {
  tagline: {
    en: 'Master the Art of 3D Movement Tracking',
    fr: 'Maîtrisez l\'Art du Suivi de Mouvement en 3D'
  },
  startGame: {
    en: 'Enter the Game',
    fr: 'Entrer dans le Jeu'
  },
  welcomeTitle: {
    en: 'Welcome to Moveception',
    fr: 'Bienvenue dans Moveception'
  },
  enterNameToStart: {
    en: 'Enter your name to start the challenge',
    fr: 'Entrez votre nom pour commencer le défi'
  },
  enterUsername: {
    en: 'Enter your username',
    fr: 'Entrez votre nom d\'utilisateur'
  },
  startPlaying: {
    en: 'Start Playing',
    fr: 'Commencer à Jouer'
  },
  startTraining: {
    en: 'Start Training',
    fr: 'Commencer l\'Entraînement'
  },
  instruction: {
    en: 'Track the highlighted spheres through space and time',
    fr: 'Suivez les sphères surlignées à travers l\'espace et le temps'
  },
  welcome: {
    en: 'Welcome Back',
    fr: 'Bon Retour'
  },
  signInToContinue: {
    en: 'Sign in to continue your training',
    fr: 'Connectez-vous pour continuer votre entraînement'
  },
  register: {
    en: 'Register',
    fr: 'S\'inscrire'
  },
  createAccount: {
    en: 'Create your account to start training',
    fr: 'Créez votre compte pour commencer l\'entraînement'
  },
  enterEmail: {
    en: 'Enter your email',
    fr: 'Entrez votre email'
  },
  enterPassword: {
    en: 'Enter your password',
    fr: 'Entrez votre mot de passe'
  },
  enterName: {
    en: 'Enter your name',
    fr: 'Entrez votre nom'
  },
  signIn: {
    en: 'Sign In',
    fr: 'Se Connecter'
  },
  noAccount: {
    en: 'Don\'t have an account?',
    fr: 'Pas de compte ?'
  },
  alreadyHaveAccount: {
    en: 'Already have an account?',
    fr: 'Vous avez déjà un compte ?'
  }
};

interface LanguageState {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, params?: { [key: string]: string | number }) => string;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set, get) => ({
      language: 'en',
      setLanguage: (lang) => set({ language: lang }),
      t: (key, params) => {
        const { language } = get();
        let text = translations[key]?.[language] || key;
        
        if (params) {
          Object.entries(params).forEach(([key, value]) => {
            text = text.replace(`{${key}}`, value.toString());
          });
        }
        
        return text;
      }
    }),
    {
      name: 'language-storage'
    }
  )
);