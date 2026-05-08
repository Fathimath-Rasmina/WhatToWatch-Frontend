import PropTypes from 'prop-types';
import { Search } from 'lucide-react';
import './Common.css';

export default function SearchBar({ 
  value = '', 
  onChange, 
  placeholder = 'Search movies, TV shows...',
  className = ''
}) {
  return (
    <div className={`search-bar-wrapper ${className}`}>
      <Search className="search-bar-icon" size={20} />
      <input
        type="text"
        className="input-pill search-bar-input"
        value={value}
        onChange={(e) => onChange && onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

SearchBar.propTypes = {
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  className: PropTypes.string,
};
