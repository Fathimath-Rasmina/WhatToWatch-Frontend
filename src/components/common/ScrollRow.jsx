import PropTypes from 'prop-types';
import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ContentCard from './ContentCard';
import './Common.css';

export default function ScrollRow({ title, items = [], type = 'movie' }) {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = direction === 'left' ? -clientWidth * 0.75 : clientWidth * 0.75;
      scrollRef.current.scrollTo({ left: scrollLeft + scrollAmount, behavior: 'smooth' });
    }
  };

  if (!items || items.length === 0) return null;

  return (
    <div className="scroll-row-container">
      {title && <h2 className="heading-3 scroll-row-title">{title}</h2>}
      
      <div className="scroll-row-wrapper">
        <button 
          className="scroll-row-btn scroll-row-btn-left hide-mobile"
          onClick={() => scroll('left')}
          aria-label="Scroll left"
        >
          <ChevronLeft size={24} />
        </button>

        <div className="scroll-row" ref={scrollRef}>
          {items.map((item) => (
            <div key={item.id} className="scroll-row-item">
              <ContentCard item={item} type={type} />
            </div>
          ))}
        </div>

        <button 
          className="scroll-row-btn scroll-row-btn-right hide-mobile"
          onClick={() => scroll('right')}
          aria-label="Scroll right"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
}

ScrollRow.propTypes = {
  title: PropTypes.string,
  items: PropTypes.array,
  type: PropTypes.oneOf(['movie', 'tv']),
};
