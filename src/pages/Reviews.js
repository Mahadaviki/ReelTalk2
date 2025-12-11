import React, { useState } from 'react';
import { FaSearch, FaFilter, FaStar, FaPlay, FaCalendarAlt, FaTag } from 'react-icons/fa';
import TrailerModal from '../components/TrailerModal';

const Reviews = ({ movies = [] }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [selectedRating, setSelectedRating] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const reviewsPerPage = 5;

  // Get unique values for filters
  const allGenres = ['All', ...new Set(movies.flatMap(movie => movie.genre))];
  const allRatings = ['All', '4.5+', '4.0+', '3.5+', '3.0+'];
  const allYears = ['All', ...new Set(movies.map(movie => movie.year).sort((a, b) => b - a))];

  // Filter movies
  const filteredMovies = movies.filter(movie => {
    const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         movie.review.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesGenre = selectedGenre === 'All' || movie.genre.includes(selectedGenre);
    
    const matchesRating = selectedRating === 'All' || 
      (selectedRating === '4.5+' && movie.rating >= 4.5) ||
      (selectedRating === '4.0+' && movie.rating >= 4.0) ||
      (selectedRating === '3.5+' && movie.rating >= 3.5) ||
      (selectedRating === '3.0+' && movie.rating >= 3.0);
    
    const matchesYear = selectedYear === 'All' || movie.year === parseInt(selectedYear);
    
    return matchesSearch && matchesGenre && matchesRating && matchesYear;
  });

  // Pagination
  const indexOfLastReview = currentPage * reviewsPerPage;
  const indexOfFirstReview = indexOfLastReview - reviewsPerPage;
  const currentReviews = filteredMovies.slice(indexOfFirstReview, indexOfLastReview);
  const totalPages = Math.ceil(filteredMovies.length / reviewsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="reviews-container">
      {/* Header */}
      <div className="reviews-header">
        <h1>Movie Reviews</h1>
        <p>Browse our comprehensive collection of movie reviews. Filter by genre, rating, or search for specific titles.</p>
      </div>

      {/* Filter Bar */}
      <div className="filter-bar">
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search reviews by title or content..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="filter-options">
          <div className="filter-group">
            <label><FaTag /> Genre:</label>
            <select 
              className="filter-select"
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
            >
              {allGenres.map(genre => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>
          </div>
          
          <div className="filter-group">
            <label><FaStar /> Rating:</label>
            <select 
              className="filter-select"
              value={selectedRating}
              onChange={(e) => setSelectedRating(e.target.value)}
            >
              {allRatings.map(rating => (
                <option key={rating} value={rating}>{rating}</option>
              ))}
            </select>
          </div>
          
          <div className="filter-group">
            <label><FaCalendarAlt /> Year:</label>
            <select 
              className="filter-select"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
            >
              {allYears.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '1.5rem'
      }}>
        <p style={{ color: 'var(--dark-gray)' }}>
          Showing {filteredMovies.length} reviews
        </p>
        <div style={{ fontSize: '0.9rem', color: 'var(--dark-gray)' }}>
          Page {currentPage} of {totalPages}
        </div>
      </div>

      {/* Reviews List */}
      <div className="review-list">
        {currentReviews.length > 0 ? (
          currentReviews.map(movie => (
            <div key={movie.id} className="review-item">
              <div className="review-header">
                <div className="review-movie-info">
                  <div className="review-poster">
                    <img src={movie.poster} alt={movie.title} />
                  </div>
                  <div className="review-title">
                    <h3>{movie.title} ({movie.year})</h3>
                    <div className="review-meta">
                      <span>{movie.genre.join(', ')}</span>
                      <span>⭐ {movie.rating}/5.0</span>
                      <span>Reviewed by ReelTalk Team</span>
                    </div>
                  </div>
                </div>
                <div className="review-rating">
                  <FaStar /> {movie.rating}
                </div>
              </div>
              
              <div className="review-content">
                <p>{movie.review}</p>
                <div className="review-actions">
                  <button 
                    className="btn btn-primary"
                    onClick={() => setSelectedMovie(movie)}
                  >
                    <FaPlay /> Watch Trailer
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="no-results" style={{ 
            textAlign: 'center', 
            padding: '3rem',
            background: 'var(--white)',
            borderRadius: '15px',
            boxShadow: 'var(--shadow)'
          }}>
            <h3>No reviews found</h3>
            <p>Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <button 
            className="page-btn"
            onClick={() => paginate(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          
          {[...Array(totalPages).keys()].map(number => (
            <button
              key={number + 1}
              className={`page-btn ${currentPage === number + 1 ? 'active' : ''}`}
              onClick={() => paginate(number + 1)}
            >
              {number + 1}
            </button>
          ))}
          
          <button 
            className="page-btn"
            onClick={() => paginate(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}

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

export default Reviews;