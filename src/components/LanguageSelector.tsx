import { useLanguageStore } from '../store/languageStore';

const FrenchFlag = () => (
  <svg className="w-6 h-6" viewBox="0 0 640 480">
    <g fillRule="evenodd" strokeWidth="1pt">
      <path fill="#fff" d="M0 0h640v480H0z"/>
      <path fill="#00267f" d="M0 0h213.3v480H0z"/>
      <path fill="#f31830" d="M426.7 0H640v480H426.7z"/>
    </g>
  </svg>
);

const BritishFlag = () => (
  <svg className="w-6 h-6" viewBox="0 0 640 480">
    <path fill="#012169" d="M0 0h640v480H0z"/>
    <path fill="#FFF" d="m75 0 244 181L562 0h78v62L400 241l240 178v61h-80L320 301 81 480H0v-60l239-178L0 64V0h75z"/>
    <path fill="#C8102E" d="m424 281 216 159v40L369 281h55zm-184 20 6 35L54 480H0l240-179zM640 0v3L391 191l2-44L590 0h50zM0 0l239 176h-60L0 42V0z"/>
    <path fill="#FFF" d="M241 0v480h160V0H241zM0 160v160h640V160H0z"/>
    <path fill="#C8102E" d="M0 193v96h640v-96H0zM273 0v480h96V0h-96z"/>
  </svg>
);

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguageStore();

  return (
    <div className="absolute top-4 left-4 flex gap-2">
      <button
        onClick={() => setLanguage('en')}
        className={`p-2 rounded-lg transition-colors ${
          language === 'en' 
            ? 'bg-blue-500/50 hover:bg-blue-500/60' 
            : 'bg-white/10 hover:bg-white/20'
        }`}
        title="English"
      >
        <BritishFlag />
        <span className="sr-only">English</span>
      </button>
      <button
        onClick={() => setLanguage('fr')}
        className={`p-2 rounded-lg transition-colors ${
          language === 'fr' 
            ? 'bg-blue-500/50 hover:bg-blue-500/60' 
            : 'bg-white/10 hover:bg-white/20'
        }`}
        title="Français"
      >
        <FrenchFlag />
        <span className="sr-only">Français</span>
      </button>
    </div>
  );
}