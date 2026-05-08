import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { getPosterUrl, POSTER_PLACEHOLDER } from '../../utils/tmdb';
import StarRating from './StarRating';
import './Common.css';

export default function ContentCard({ item, type = 'movie' }) {
  if (!item) return null;

  const id = item.id;
  const title = item.title || item.name;
  const posterPath = item.poster_path;
  const rating = item.vote_average;
  const releaseDate = item.release_date || item.first_air_date;
  const year = releaseDate ? new Date(releaseDate).getFullYear() : '';
  
  const posterUrl = posterPath ? getPosterUrl(posterPath, 'w342') : POSTER_PLACEHOLDER;
  const linkTo = `/${type}/${id}`;

  return (
    <Link to={linkTo} className="content-card card">
      <div className="content-card-image-wrapper">
        <img src={posterUrl} alt={title} className="content-card-image" loading="lazy" />
        <div className="content-card-overlay">
          {rating > 0 && (
            <div className="content-card-rating">
              <StarRating rating={rating} showText={true} />
            </div>
          )}
        </div>
      </div>
      <div className="content-card-info">
        <h3 className="content-card-title">{title}</h3>
        {year && <span className="content-card-year text-muted">{year}</span>}
      </div>
    </Link>
  );
}

ContentCard.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string,
    name: PropTypes.string,
    poster_path: PropTypes.string,
    vote_average: PropTypes.number,
    release_date: PropTypes.string,
    first_air_date: PropTypes.string,
  }),
  type: PropTypes.oneOf(['movie', 'tv']),
};
