import PropTypes from 'prop-types';
import { getGenreName } from '../../utils/genres';

export default function GenreTag({ genreId, genreName, className = '' }) {
  const name = genreName || (genreId ? getGenreName(genreId) : '');

  if (!name || name === 'Unknown') return null;

  return <span className={`tag ${className}`}>{name}</span>;
}

GenreTag.propTypes = {
  genreId: PropTypes.number,
  genreName: PropTypes.string,
  className: PropTypes.string,
};
