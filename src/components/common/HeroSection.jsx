import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { Play, Info } from 'lucide-react';
import { getBackdropUrl } from '../../utils/tmdb';
import StarRating from './StarRating';
import GenreTag from './GenreTag';
import './Common.css';

export default function HeroSection({ item, type = 'movie' }) {
  if (!item) return null;

  const title = item.title || item.name;
  const backdropUrl = getBackdropUrl(item.backdrop_path, 'w1280') || getBackdropUrl(item.poster_path, 'w1280');
  const overview = item.overview;
  const rating = item.vote_average;
  const genreIds = item.genre_ids || [];

  return (
    <div 
      className="hero-section" 
      style={{ 
        backgroundImage: `url(${backdropUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center top'
      }}
    >
      <div className="hero-overlay gradient-overlay" />
      <div className="hero-overlay-left" />
      
      <div className="hero-content container">
        <h1 className="heading-1 hero-title">{title}</h1>
        
        <div className="hero-meta flex-center" style={{ justifyContent: 'flex-start', gap: 'var(--space-md)', flexWrap: 'wrap', marginBottom: 'var(--space-md)' }}>
          {rating > 0 && <StarRating rating={rating} showText={true} />}
          
          <div className="hero-genres flex-center" style={{ gap: 'var(--space-xs)', flexWrap: 'wrap' }}>
            {genreIds.slice(0, 3).map(id => (
              <GenreTag key={id} genreId={id} />
            ))}
          </div>
        </div>

        {overview && (
          <p className="body-text hero-overview hide-mobile">
            {overview.length > 200 ? `${overview.substring(0, 200)}...` : overview}
          </p>
        )}

        <div className="hero-actions flex-center" style={{ justifyContent: 'flex-start', gap: 'var(--space-md)', marginTop: 'var(--space-lg)' }}>
          <button className="btn btn-primary">
            <Play size={18} fill="currentColor" />
            Trailer
          </button>
          <Link to={`/${type}/${item.id}`} className="btn btn-secondary glass-panel">
            <Info size={18} />
            More Info
          </Link>
        </div>
      </div>
    </div>
  );
}

HeroSection.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string,
    name: PropTypes.string,
    backdrop_path: PropTypes.string,
    poster_path: PropTypes.string,
    overview: PropTypes.string,
    vote_average: PropTypes.number,
    genre_ids: PropTypes.arrayOf(PropTypes.number),
  }),
  type: PropTypes.oneOf(['movie', 'tv']),
};
