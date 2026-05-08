import { GENRE_MAP } from '../../utils/genres';
import './Onboarding.css';

// Curated list of main genres for the picker (skip niche/TV-only ones)
const PICKER_GENRES = [
  28, 12, 16, 35, 80, 99, 18, 10751, 14, 36, 27, 10402, 9648, 10749, 878, 53,
  10752, 37,
];

const GENRE_EMOJIS = {
  28: '💥',
  12: '🗺️',
  16: '🎨',
  35: '😂',
  80: '🔫',
  99: '📹',
  18: '🎭',
  10751: '👨‍👩‍👧',
  14: '🧙',
  36: '📜',
  27: '👻',
  10402: '🎵',
  9648: '🔍',
  10749: '💕',
  878: '🚀',
  53: '😰',
  10752: '⚔️',
  37: '🤠',
};

export default function StepGenres({ selected, onChange }) {
  const toggle = (genreId) => {
    if (selected.includes(genreId)) {
      onChange(selected.filter((id) => id !== genreId));
    } else {
      onChange([...selected, genreId]);
    }
  };

  return (
    <div className="onboarding-step animate-fade-in-up">
      <h2 className="onboarding-step-title">Pick your favourite genres</h2>
      <p className="onboarding-step-subtitle">
        Select at least 3 genres you enjoy. We'll personalise your recommendations.
      </p>

      <div className="genre-picker-grid">
        {PICKER_GENRES.map((id) => (
          <button
            key={id}
            className={`genre-picker-chip ${
              selected.includes(id) ? 'genre-picker-chip--active' : ''
            }`}
            onClick={() => toggle(id)}
            type="button"
            id={`genre-${id}`}
          >
            <span className="genre-picker-emoji">
              {GENRE_EMOJIS[id] || '🎞️'}
            </span>
            <span className="genre-picker-name">{GENRE_MAP[id]}</span>
            {selected.includes(id) && (
              <span className="genre-picker-check">✓</span>
            )}
          </button>
        ))}
      </div>

      <p className="onboarding-counter">
        {selected.length} selected
        {selected.length < 3 && (
          <span className="text-muted"> — pick at least 3</span>
        )}
      </p>
    </div>
  );
}
