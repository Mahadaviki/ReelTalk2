import React, { useState, useEffect } from 'react';
import MovieCard from '../components/MovieCard';
import TrailerModal from '../components/TrailerModal';
import { FaThumbsUp, FaRandom, FaFire, FaAward, FaTheaterMasks, FaRocket, FaHeart } from 'react-icons/fa';

const Recommendations = ({ movies = [] }) => {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [randomMovie, setRandomMovie] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  
  // Filter recommended movies
  const recommendedMovies = movies.filter(movie => movie.recommended);
  
  // Categories
  const categories = [
    { id: 'action', name: 'Action & Adventure', icon: <FaRocket />, count: recommendedMovies.filter(m => m.genre.includes('Action') || m.genre.includes('Adventure')).length },
    { id: 'drama', name: 'Drama', icon: <FaTheaterMasks />, count: recommendedMovies.filter(m => m.genre.includes('Drama')).length },
    { id: 'top', name: 'Top Rated', icon: <FaAward />, count: recommendedMovies.filter(m => m.rating >= 4.5).length },
    { id: 'sci-fi', name: 'Sci-Fi & Fantasy', icon: <FaFire />, count: recommendedMovies.filter(m => m.genre.includes('Sci-Fi') || m.genre.includes('Fantasy')).length },
  ];

  // Get random recommendation on mount
  useEffect(() => {
    if (recommendedMovies.length > 0) {
      setRandomMovie(getRandomRecommendation());
    }
  }, [recommendedMovies]);

  const getRandomRecommendation = () => {
    const randomIndex = Math.floor(Math.random() * recommendedMovies.length);
    return recommendedMovies[randomIndex];
  };

  // Filter by category
  const getFilteredMovies = () => {
    if (activeCategory === 'all') return recommendedMovies;
    
    switch(activeCategory) {
      case 'action':
        return recommendedMovies.filter(m => m.genre.includes('Action') || m.genre.includes('Adventure'));
      case 'drama':
        return recommendedMovies.filter(m => m.genre.includes('Drama'));
      case 'top':
        return recommendedMovies.filter(m => m.rating >= 4.5);
      case 'sci-fi':
        return recommendedMovies.filter(m => m.genre.includes('Sci-Fi') || m.genre.includes('Fantasy'));
      default:
        return recommendedMovies;
    }
  };

  const filteredMovies = getFilteredMovies();

  return (
    <div className="recommendations-container">
      {/* Header */}
      <div className="recommendations-header">
        <h1><FaThumbsUp /> Curated Recommendations</h1>
        <p className="recommendations-intro">
          Discover hand-picked movie recommendations based on our expert reviews. 
          Whether you're looking for thrilling action, emotional drama, or mind-bending sci-fi, 
          we've got the perfect movie for your next watch.
        </p>
      </div>

      {/* Random Recommendation */}
      <div className="random-recommendation">
        <h3><FaRandom /> Not sure what to watch?</h3>
        <p>Try our random recommendation generator!</p>
        
        {randomMovie && (
          <div className="random-movie">
            <div className="random-poster">
              <img src={randomMovie.poster} alt={randomMovie.title} />
            </div>
            <div className="random-info">
              <h4>{randomMovie.title} ({randomMovie.year})</h4>
              <div className="random-rating">
                ⭐ {randomMovie.rating}/5.0
              </div>
              <p className="random-review">
                {randomMovie.review.substring(0, 150)}...
              </p>
              <div className="review-actions">
                <button 
                  className="btn btn-primary"
                  onClick={() => setSelectedMovie(randomMovie)}
                >
                  Watch Trailer
                </button>
                <button 
                  className="btn btn-secondary"
                  onClick={() => setRandomMovie(getRandomRecommendation())}
                >
                  <FaRandom /> Get Another
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Categories */}
      <div className="recommendation-categories">
        <h2 className="section-title">Browse by Category</h2>
        <div className="categories-grid">
          <div 
            className={`category-card ${activeCategory === 'all' ? 'active' : ''}`}
            onClick={() => setActiveCategory('all')}
            style={{ cursor: 'pointer' }}
          >
            <div className="category-icon" style={{ background: 'linear-gradient(135deg, var(--orange), var(--light-orange))' }}>
              <FaThumbsUp />
            </div>
            <h4>All Recommendations</h4>
            <p>{recommendedMovies.length} movies</p>
            <div className="category-movies">
              {recommendedMovies.slice(0, 3).map(movie => (
                <span key={movie.id} className="genre-tag">{movie.title.split(' ')[0]}</span>
              ))}
            </div>
          </div>
          
          {categories.map(category => (
            <div 
              key={category.id}
              className={`category-card ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
              style={{ cursor: 'pointer' }}
            >
              <div className="category-icon">
                {category.icon}
              </div>
              <h4>{category.name}</h4>
              <p>{category.count} movies</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Movies Grid */}
      <div style={{ marginTop: '3rem' }}>
        <div className="section-header">
          <h2 className="section-title">
            {activeCategory === 'all' ? 'All Recommendations' : 
             categories.find(c => c.id === activeCategory)?.name}
            <span style={{ fontSize: '1rem', marginLeft: '1rem', color: 'var(--dark-gray)' }}>
              ({filteredMovies.length} movies)
            </span>
          </h2>
        </div>
        
        {filteredMovies.length > 0 ? (
          <div className="movie-grid">
            {filteredMovies.map(movie => (
              <MovieCard 
                key={movie.id} 
                movie={movie} 
                onTrailerClick={setSelectedMovie}
              />
            ))}
          </div>
        ) : (
          <div className="no-results" style={{ 
            textAlign: 'center', 
            padding: '3rem',
            background: 'var(--white)',
            borderRadius: '15px',
            boxShadow: 'var(--shadow)'
          }}>
            <h3>No movies in this category</h3>
            <p>Try selecting a different category.</p>
          </div>
        )}
      </div>

      {/* Why These Movies */}
      <div className="why-section">
        <h2 className="section-title" style={{ border: 'none' }}>Why We Recommend These</h2>
        <ul className="why-list">
          <li>
            <strong>Story Quality:</strong> Compelling narratives and well-developed characters
          </li>
          <li>
            <strong>Cinematography:</strong> Visual excellence and creative direction
          </li>
          <li>
            <strong>Acting Performance:</strong> Outstanding performances by cast members
          </li>
          <li>
            <strong>Cultural Impact:</strong> Movies that have influenced cinema or society
          </li>
          <li>
            <strong>Entertainment Value:</strong> High rewatchability and audience engagement
          </li>
        </ul>
      </div>

      {/* Trailer Modal */}
      {selectedMovie && (
        <TrailerModal 
          movie={selectedMovie} 
          onClose={() => setSelectedMovie(null)} 
        />
      )}
    </div>
  );
};

export default Recommendations;