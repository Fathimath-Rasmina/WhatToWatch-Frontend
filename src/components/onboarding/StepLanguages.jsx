import { LANGUAGE_MAP } from '../../utils/genres';
import './Onboarding.css';

const PICKER_LANGUAGES = [
  'en', 'ko', 'ja', 'zh', 'hi', 'es', 'fr', 'de', 'it', 'pt',
  'ru', 'th', 'tr', 'ar', 'ta', 'te', 'ml', 'id', 'tl', 'pl',
  'sv', 'da', 'no', 'nl',
];

const LANGUAGE_FLAGS = {
  en: '🇬🇧', ko: '🇰🇷', ja: '🇯🇵', zh: '🇨🇳', hi: '🇮🇳',
  es: '🇪🇸', fr: '🇫🇷', de: '🇩🇪', it: '🇮🇹', pt: '🇧🇷',
  ru: '🇷🇺', th: '🇹🇭', tr: '🇹🇷', ar: '🇸🇦', ta: '🇮🇳',
  te: '🇮🇳', ml: '🇮🇳', id: '🇮🇩', tl: '🇵🇭', pl: '🇵🇱',
  sv: '🇸🇪', da: '🇩🇰', no: '🇳🇴', nl: '🇳🇱',
};

export default function StepLanguages({ selected, onChange }) {
  const toggle = (code) => {
    if (selected.includes(code)) {
      onChange(selected.filter((c) => c !== code));
    } else {
      onChange([...selected, code]);
    }
  };

  return (
    <div className="onboarding-step animate-fade-in-up">
      <h2 className="onboarding-step-title">What languages do you prefer?</h2>
      <p className="onboarding-step-subtitle">
        Select languages you're comfortable watching in. We'll prioritise content in these languages.
      </p>

      <div className="language-picker-grid">
        {PICKER_LANGUAGES.map((code) => (
          <button
            key={code}
            className={`language-picker-chip ${
              selected.includes(code) ? 'language-picker-chip--active' : ''
            }`}
            onClick={() => toggle(code)}
            type="button"
            id={`lang-${code}`}
          >
            <span className="language-picker-flag">
              {LANGUAGE_FLAGS[code] || '🌐'}
            </span>
            <span className="language-picker-name">
              {LANGUAGE_MAP[code]}
            </span>
          </button>
        ))}
      </div>

      <p className="onboarding-counter">
        {selected.length} selected
        {selected.length === 0 && (
          <span className="text-muted"> — pick at least 1</span>
        )}
      </p>
    </div>
  );
}
