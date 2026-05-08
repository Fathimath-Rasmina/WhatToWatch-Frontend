import './Onboarding.css';

const CONTENT_TYPES = [
  {
    value: 'movie',
    emoji: '🎬',
    label: 'Movies',
    description: 'Feature films, blockbusters, indie gems',
  },
  {
    value: 'tv',
    emoji: '📺',
    label: 'TV Shows',
    description: 'Series, dramas, limited runs',
  },
  {
    value: 'both',
    emoji: '🍿',
    label: 'Both',
    description: 'Movies and TV shows — give me everything',
  },
];

export default function StepContentType({ value, onChange }) {
  return (
    <div className="onboarding-step animate-fade-in-up">
      <h2 className="onboarding-step-title">What do you watch?</h2>
      <p className="onboarding-step-subtitle">
        Pick your preferred content type. You can change this anytime.
      </p>

      <div className="content-type-grid">
        {CONTENT_TYPES.map((type) => (
          <button
            key={type.value}
            className={`content-type-card ${
              value === type.value ? 'content-type-card--active' : ''
            }`}
            onClick={() => onChange(type.value)}
            type="button"
            id={`content-type-${type.value}`}
          >
            <span className="content-type-emoji">{type.emoji}</span>
            <span className="content-type-label">{type.label}</span>
            <span className="content-type-desc">{type.description}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
