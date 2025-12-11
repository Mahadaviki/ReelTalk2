import React, { useState, useEffect } from 'react';
import MovieCard from '../components/MovieCard';
import TrailerModal from '../components/TrailerModal';
import { FaArrowDown, FaFire, FaStar, FaPlay, FaFilm, FaUsers, FaCalendarAlt, FaSearch, FaFilter } from 'react-icons/fa';

const Home = ({ movies = [] }) => {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [featuredMovies, setFeaturedMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [latestMovies, setLatestMovies] = useState([]);
  
  useEffect(() => {
    if (movies.length > 0) {
      setFeaturedMovies(movies.slice(0, 3));
      const sortedByRating = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 4);
      setTopRatedMovies(sortedByRating);
      const sortedByYear = [...movies].sort((a, b) => b.year - a.year).slice(0, 3);
      setLatestMovies(sortedByYear);
    }
  }, [movies]);

  const scrollToMovies = () => {
    document.getElementById('featured-movies').scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  return (
    <>
      {/* Hero Section dengan Gambar */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Discover Cinematic <span className="highlight">Excellence</span>
            </h1>
            
            <p className="hero-subtitle">
              Your trusted source for honest movie reviews, curated recommendations, 
              and exclusive insights from film enthusiasts worldwide.
            </p>
            
            {/* Stats */}
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">{movies.length || 10}+</span>
                <span className="stat-label">Movies Reviewed</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">
                  {movies.length > 0 
                    ? (movies.reduce((acc, movie) => acc + movie.rating, 0) / movies.length).toFixed(1)
                    : '4.7'}
                </span>
                <span className="stat-label">Avg Rating</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">2025</span>
                <span className="stat-label">Latest Reviews</span>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={scrollToMovies}>
                <FaPlay /> Explore Movies
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => movies.length > 0 && setSelectedMovie(movies[0])}
              >
                <FaFilm /> Watch Featured Trailer
              </button>
              <button 
                className="btn btn-outline" 
                onClick={() => document.getElementById('latest-releases').scrollIntoView({ behavior: 'smooth' })}
              >
                <FaCalendarAlt /> Latest Releases
              </button>
            </div>
          </div>
          
          {/* Hero Image */}
          <div className="hero-image">
            <div className="floating-cards">
              <div className="floating-card card-1">
                <img src="https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg" alt="Inception" />
                <div className="card-label">Top Rated</div>
              </div>
              <div className="floating-card card-2">
                <img src="https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg" alt="The Dark Knight" />
                <div className="card-label">Fan Favorite</div>
              </div>
              <div className="floating-card card-3">
                <img src="https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_.jpg" alt="Parasite" />
                <div className="card-label">Award Winning</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="scroll-indicator" onClick={scrollToMovies}>
          <FaArrowDown />
        </div>
      </section>

      {/* Main Content */}
      <div className="main-container">
        {/* Featured Movies */}
        <section id="featured-movies">
          <div className="section-header">
            <h2 className="section-title">
              <FaFire style={{ color: '#FF3E00' }} /> Featured This Week
            </h2>
            <div className="section-actions">
              <button className="btn btn-outline" style={{ fontSize: '0.9rem', padding: '0.7rem 1.5rem' }}>
                <FaFilter /> Filter
              </button>
              <button className="btn btn-outline" style={{ fontSize: '0.9rem', padding: '0.7rem 1.5rem' }}>
                <FaSearch /> Search
              </button>
            </div>
          </div>
          
          {featuredMovies.length > 0 ? (
            <div className="movie-grid">
              {featuredMovies.map(movie => (
                <MovieCard 
                  key={movie.id} 
                  movie={movie} 
                  onTrailerClick={setSelectedMovie}
                />
              ))}
            </div>
          ) : (
            <div className="loading-placeholder">
              <div className="spinner"></div>
              <h3>Loading Movies...</h3>
              <p>Connecting to movie database...</p>
            </div>
          )}
        </section>

        {/* Top Rated Movies */}
        <section>
          <div className="section-header">
            <h2 className="section-title">
              <FaStar style={{ color: '#FFD700' }} /> Top Rated Films
            </h2>
            <button className="btn btn-outline" style={{ fontSize: '0.9rem', padding: '0.7rem 1.5rem' }}>
              View All <FaArrowDown />
            </button>
          </div>
          
          {topRatedMovies.length > 0 ? (
            <div className="movie-grid">
              {topRatedMovies.map(movie => (
                <MovieCard 
                  key={movie.id} 
                  movie={movie} 
                  onTrailerClick={setSelectedMovie}
                />
              ))}
            </div>
          ) : null}
        </section>

        {/* Latest Releases */}
        <section id="latest-releases">
          <div className="section-header">
            <h2 className="section-title">
              <FaCalendarAlt style={{ color: '#00B4D8' }} /> Latest Releases
            </h2>
            <span style={{ color: '#6C757D', fontSize: '0.9rem' }}>
              {new Date().getFullYear()} Edition
            </span>
          </div>
          
          {latestMovies.length > 0 ? (
            <div className="movie-grid">
              {latestMovies.map(movie => (
                <MovieCard 
                  key={movie.id} 
                  movie={movie} 
                  onTrailerClick={setSelectedMovie}
                />
              ))}
            </div>
          ) : null}
        </section>

        {/* Call to Action */}
        <section>
          <div className="cta-section">
            <div className="cta-icon">
              <FaUsers />
            </div>
            <h2>Join Our Film Community</h2>
            <p>
              Share your reviews, rate movies, and connect with fellow film enthusiasts from around the world.
            </p>
            <div className="cta-buttons">
              <button className="btn btn-primary">
                Create Account
              </button>
              <button className="btn btn-secondary">
                Browse All Movies
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Trailer Modal */}
      {selectedMovie && (
        <TrailerModal 
          movie={selectedMovie} 
          onClose={() => setSelectedMovie(null)} 
        />
      )}
    </>
  );
};

export default Home;