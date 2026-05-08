import { useState } from 'react';
import HeroSection from '../components/common/HeroSection';
import ScrollRow from '../components/common/ScrollRow';
import SearchBar from '../components/common/SearchBar';

// Mock data for testing
const mockHero = {
  id: 1,
  title: 'Inception',
  backdrop_path: '/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg',
  overview: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
  vote_average: 8.8,
  genre_ids: [28, 878, 12]
};

const mockItems = Array.from({ length: 8 }, (_, i) => ({
  id: i + 100,
  title: `Test Movie ${i + 1}`,
  poster_path: '/qJ2tW6WMUDux911r6m7haRef0WH.jpg', // Dark Knight poster as dummy
  vote_average: 7.0 + (i % 3),
  release_date: '2008-07-16'
}));

export default function HomePage() {
  const [search, setSearch] = useState('');

  return (
    <div className="animate-fade-in" style={{ paddingBottom: 'var(--space-3xl)' }}>
      <HeroSection item={mockHero} />
      
      <div className="container">
        <div style={{ marginBottom: 'var(--space-2xl)' }}>
          <SearchBar 
            value={search} 
            onChange={setSearch} 
            placeholder="Search for movies or TV shows..." 
          />
        </div>

        <ScrollRow title="Trending Now" items={mockItems} />
        <ScrollRow title="Because you liked Inception" items={mockItems} />
      </div>
    </div>
  );
}
