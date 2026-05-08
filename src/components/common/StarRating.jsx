import PropTypes from 'prop-types';
import { Star, StarHalf } from 'lucide-react';
import './Common.css';

export default function StarRating({ rating = 0, maxStars = 5, showText = true }) {
  // Convert 0-10 rating to 0-maxStars rating (e.g., 7.5/10 -> 3.75/5)
  const normalizedRating = (rating / 10) * maxStars;
  
  const fullStars = Math.floor(normalizedRating);
  const hasHalfStar = (normalizedRating % 1) >= 0.5;
  const emptyStars = Math.max(0, maxStars - fullStars - (hasHalfStar ? 1 : 0));

  return (
    <div className="star-rating" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)' }}>
      <div className="stars flex-center" style={{ gap: '2px' }}>
        {[...Array(fullStars)].map((_, i) => (
          <Star key={`full-${i}`} size={16} className="text-accent" fill="currentColor" />
        ))}
        {hasHalfStar && <StarHalf size={16} className="text-accent" fill="currentColor" />}
        {[...Array(emptyStars)].map((_, i) => (
          <Star key={`empty-${i}`} size={16} className="text-muted" />
        ))}
      </div>
      {showText && (
        <span className="rating-text" style={{ fontSize: 'var(--font-sm)', fontWeight: 600 }}>
          {rating > 0 ? rating.toFixed(1) : 'NR'}
        </span>
      )}
    </div>
  );
}

StarRating.propTypes = {
  rating: PropTypes.number,
  maxStars: PropTypes.number,
  showText: PropTypes.bool,
};
