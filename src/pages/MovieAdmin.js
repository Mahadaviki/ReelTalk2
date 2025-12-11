import React, { useState, useEffect } from 'react';
import { 
  FaPlus, FaEdit, FaTrash, FaSave, FaTimes, FaFilm, FaStar, 
  FaYoutube, FaImage, FaCalendarAlt, FaTags, FaSearch, FaFilter,
  FaSync, FaCheckCircle, FaExclamationTriangle
} from 'react-icons/fa';
import MovieCard from '../components/MovieCard';

const MovieAdmin = ({ 
  movies, 
  onAddMovie, 
  onUpdateMovie, 
  onDeleteMovie, 
  onRefresh,
  onTrailerClick 
}) => {
  const [editingId, setEditingId] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterGenre, setFilterGenre] = useState('All');
  const [formData, setFormData] = useState({
    title: '',
    year: new Date().getFullYear(),
    genre: '',
    rating: 4.0,
    review: '',
    poster: '',
    trailer: '',
    recommended: false
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Get unique genres for filter
  const allGenres = ['All', ...new Set(movies.flatMap(movie => movie.genre))];

  // Filter movies based on search and genre
  const filteredMovies = movies.filter(movie => {
    const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         movie.review.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = filterGenre === 'All' || movie.genre.includes(filterGenre);
    
    return matchesSearch && matchesGenre;
  });

  // Validate form
  const validateForm = () => {
    const errors = {};
    
    if (!formData.title.trim()) errors.title = 'Title is required';
    if (!formData.genre.trim()) errors.genre = 'Genre is required';
    if (!formData.poster.trim()) errors.poster = 'Poster URL is required';
    if (!formData.review.trim()) errors.review = 'Review is required';
    
    if (formData.rating < 1 || formData.rating > 5) {
      errors.rating = 'Rating must be between 1 and 5';
    }
    
    if (formData.year < 1900 || formData.year > new Date().getFullYear() + 5) {
      errors.year = 'Year must be between 1900 and current year + 5';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle form input change
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    
    // Clear error for this field
    if (formErrors[name]) {
      setFormErrors({
        ...formErrors,
        [name]: ''
      });
    }
  };

  // Handle add movie
  const handleAddMovie = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    try {
      const genres = formData.genre.split(',').map(g => g.trim()).filter(g => g);
      
      const newMovie = {
        title: formData.title,
        year: parseInt(formData.year),
        genre: genres,
        rating: parseFloat(formData.rating),
        review: formData.review,
        poster: formData.poster,
        trailer: formData.trailer,
        recommended: formData.recommended
      };
      
      const result = await onAddMovie(newMovie);
      if (result.success) {
        setIsAdding(false);
        setFormData({
          title: '',
          year: new Date().getFullYear(),
          genre: '',
          rating: 4.0,
          review: '',
          poster: '',
          trailer: '',
          recommended: false
        });
        setFormErrors({});
      }
    } catch (error) {
      console.error('Error adding movie:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle update movie
  const handleUpdateMovie = async (id) => {
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    try {
      const genres = formData.genre.split(',').map(g => g.trim()).filter(g => g);
      
      const updatedMovie = {
        title: formData.title,
        year: parseInt(formData.year),
        genre: genres,
        rating: parseFloat(formData.rating),
        review: formData.review,
        poster: formData.poster,
        trailer: formData.trailer,
        recommended: formData.recommended
      };
      
      const result = await onUpdateMovie(id, updatedMovie);
      if (result.success) {
        setEditingId(null);
        setFormData({
          title: '',
          year: new Date().getFullYear(),
          genre: '',
          rating: 4.0,
          review: '',
          poster: '',
          trailer: '',
          recommended: false
        });
        setFormErrors({});
      }
    } catch (error) {
      console.error('Error updating movie:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle delete movie
  const handleDeleteMovie = async (id) => {
    if (window.confirm('Are you sure you want to delete this movie?')) {
      await onDeleteMovie(id);
    }
  };

  // Start editing a movie
  const startEdit = (movie) => {
    setEditingId(movie.id);
    setFormData({
      title: movie.title,
      year: movie.year,
      genre: Array.isArray(movie.genre) ? movie.genre.join(', ') : movie.genre,
      rating: movie.rating,
      review: movie.review,
      poster: movie.poster,
      trailer: movie.trailer || '',
      recommended: movie.recommended || false
    });
    setIsAdding(false);
    setFormErrors({});
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null);
    setFormData({
      title: '',
      year: new Date().getFullYear(),
      genre: '',
      rating: 4.0,
      review: '',
      poster: '',
      trailer: '',
      recommended: false
    });
    setFormErrors({});
  };

  // Cancel adding
  const cancelAdd = () => {
    setIsAdding(false);
    setFormData({
      title: '',
      year: new Date().getFullYear(),
      genre: '',
      rating: 4.0,
      review: '',
      poster: '',
      trailer: '',
      recommended: false
    });
    setFormErrors({});
  };

  // Stats
  const stats = {
    total: movies.length,
    recommended: movies.filter(m => m.recommended).length,
    averageRating: movies.length > 0 
      ? (movies.reduce((acc, movie) => acc + movie.rating, 0) / movies.length).toFixed(1)
      : '0.0'
  };

  return (
    <div className="admin-container">
      <div className="admin-header">
        <div className="admin-title-section">
          <h1>
            <FaFilm style={{ marginRight: '10px', color: 'var(--orange)' }} />
            Movie Administration
          </h1>
          <p className="admin-subtitle">
            Manage your movie database. Add, edit, or delete movies.
          </p>
        </div>
        
        <div className="admin-stats">
          <div className="stat-card">
            <div className="stat-number">{stats.total}</div>
            <div className="stat-label">Total Movies</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.recommended}</div>
            <div className="stat-label">Recommended</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.averageRating}</div>
            <div className="stat-label">Avg Rating</div>
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="admin-action-bar">
        <div className="search-filter-section">
          <div className="search-box">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search movies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="filter-select">
            <FaFilter />
            <select value={filterGenre} onChange={(e) => setFilterGenre(e.target.value)}>
              {allGenres.map(genre => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>
          </div>
          
          <button 
            className="btn btn-secondary"
            onClick={onRefresh}
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <FaSync /> Refresh
          </button>
        </div>
        
        <button 
          className="btn btn-primary"
          onClick={() => {
            setIsAdding(true);
            setEditingId(null);
          }}
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <FaPlus /> Add New Movie
        </button>
      </div>

      {/* Add/Edit Form */}
      {(isAdding || editingId) && (
        <div className="admin-form-card">
          <div className="form-header">
            <h3>
              {editingId ? 'Edit Movie' : 'Add New Movie'}
              {editingId && (
                <span style={{ fontSize: '0.9rem', marginLeft: '10px', opacity: 0.7 }}>
                  ID: {editingId}
                </span>
              )}
            </h3>
            <button 
              className="close-form-btn"
              onClick={editingId ? cancelEdit : cancelAdd}
            >
              <FaTimes />
            </button>
          </div>
          
          <form onSubmit={editingId ? (e) => { e.preventDefault(); handleUpdateMovie(editingId); } : handleAddMovie}>
            <div className="form-grid">
              {/* Title */}
              <div className="form-group">
                <label>
                  <FaFilm /> Movie Title *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Enter movie title"
                  className={formErrors.title ? 'error' : ''}
                />
                {formErrors.title && (
                  <div className="error-message">
                    <FaExclamationTriangle /> {formErrors.title}
                  </div>
                )}
              </div>
              
              {/* Year */}
              <div className="form-group">
                <label>
                  <FaCalendarAlt /> Release Year *
                </label>
                <input
                  type="number"
                  name="year"
                  value={formData.year}
                  onChange={handleInputChange}
                  min="1900"
                  max={new Date().getFullYear() + 5}
                  className={formErrors.year ? 'error' : ''}
                />
                {formErrors.year && (
                  <div className="error-message">
                    <FaExclamationTriangle /> {formErrors.year}
                  </div>
                )}
              </div>
              
              {/* Genre */}
              <div className="form-group">
                <label>
                  <FaTags /> Genres *
                </label>
                <input
                  type="text"
                  name="genre"
                  value={formData.genre}
                  onChange={handleInputChange}
                  placeholder="Action, Drama, Comedy (comma separated)"
                  className={formErrors.genre ? 'error' : ''}
                />
                {formErrors.genre && (
                  <div className="error-message">
                    <FaExclamationTriangle /> {formErrors.genre}
                  </div>
                )}
              </div>
              
              {/* Rating */}
              <div className="form-group">
                <label>
                  <FaStar /> Rating (1-5) *
                </label>
                <div className="rating-input">
                  <input
                    type="number"
                    name="rating"
                    value={formData.rating}
                    onChange={handleInputChange}
                    min="1"
                    max="5"
                    step="0.1"
                    className={formErrors.rating ? 'error' : ''}
                  />
                  <div className="rating-stars">
                    {[1, 2, 3, 4, 5].map(star => (
                      <span
                        key={star}
                        className={`star ${star <= Math.round(formData.rating) ? 'active' : ''}`}
                        onClick={() => setFormData({...formData, rating: star})}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </div>
                {formErrors.rating && (
                  <div className="error-message">
                    <FaExclamationTriangle /> {formErrors.rating}
                  </div>
                )}
              </div>
              
              {/* Poster URL */}
              <div className="form-group full-width">
                <label>
                  <FaImage /> Poster URL *
                </label>
                <input
                  type="url"
                  name="poster"
                  value={formData.poster}
                  onChange={handleInputChange}
                  placeholder="https://example.com/poster.jpg"
                  className={formErrors.poster ? 'error' : ''}
                />
                {formErrors.poster && (
                  <div className="error-message">
                    <FaExclamationTriangle /> {formErrors.poster}
                  </div>
                )}
                {formData.poster && (
                  <div className="preview-container">
                    <p>Preview:</p>
                    <img 
                      src={formData.poster} 
                      alt="Poster preview" 
                      className="poster-preview"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=400&q=80';
                      }}
                    />
                  </div>
                )}
              </div>
              
              {/* Trailer URL */}
              <div className="form-group full-width">
                <label>
                  <FaYoutube /> Trailer URL (YouTube)
                </label>
                <input
                  type="url"
                  name="trailer"
                  value={formData.trailer}
                  onChange={handleInputChange}
                  placeholder="https://youtube.com/embed/..."
                />
              </div>
              
              {/* Review */}
              <div className="form-group full-width">
                <label>Review *</label>
                <textarea
                  name="review"
                  value={formData.review}
                  onChange={handleInputChange}
                  rows="5"
                  placeholder="Write your detailed review here..."
                  className={formErrors.review ? 'error' : ''}
                />
                {formErrors.review && (
                  <div className="error-message">
                    <FaExclamationTriangle /> {formErrors.review}
                  </div>
                )}
              </div>
              
              {/* Recommended Checkbox */}
              <div className="form-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="recommended"
                    checked={formData.recommended}
                    onChange={handleInputChange}
                  />
                  <span className="checkmark"></span>
                  Mark as Recommended
                </label>
              </div>
            </div>
            
            <div className="form-actions">
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <div className="spinner-small"></div>
                    {editingId ? 'Updating...' : 'Adding...'}
                  </>
                ) : (
                  <>
                    <FaSave /> {editingId ? 'Update Movie' : 'Add Movie'}
                  </>
                )}
              </button>
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={editingId ? cancelEdit : cancelAdd}
                disabled={isSubmitting}
              >
                <FaTimes /> Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Movies Grid */}
      <div className="movies-grid-section">
        <div className="section-header">
          <h3>
            Movies ({filteredMovies.length})
            <span style={{ fontSize: '1rem', marginLeft: '10px', color: 'var(--dark-gray)' }}>
              Showing {filteredMovies.length} of {movies.length} movies
            </span>
          </h3>
        </div>
        
        {filteredMovies.length > 0 ? (
          <div className="movie-grid">
            {filteredMovies.map(movie => (
              <MovieCard 
                key={movie.id} 
                movie={movie} 
                onTrailerClick={onTrailerClick}
                onEditClick={startEdit}
                onDeleteClick={handleDeleteMovie}
                isAdmin={true}
              />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <FaFilm style={{ fontSize: '3rem', color: 'var(--dark-gray)', marginBottom: '1rem' }} />
            <h3>No movies found</h3>
            <p>Try adjusting your search or add a new movie.</p>
            <button 
              className="btn btn-primary"
              onClick={() => setIsAdding(true)}
            >
              <FaPlus /> Add Your First Movie
            </button>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <h3>Quick Actions</h3>
        <div className="action-buttons">
          <button 
            className="btn btn-secondary"
            onClick={() => {
              navigator.clipboard.writeText(JSON.stringify(movies, null, 2));
              alert('Movie data copied to clipboard!');
            }}
          >
            Export All Data
          </button>
          <button 
            className="btn btn-secondary"
            onClick={() => {
              if (window.confirm('This will reset the database to initial state. Continue?')) {
                onRefresh();
              }
            }}
          >
            Reset Database
          </button>
          <a 
            href="http://localhost:3001/movies" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            View Raw JSON
          </a>
        </div>
      </div>

      <style jsx>{`
        .admin-container {
          padding: 2rem;
          max-width: 1400px;
          margin: 0 auto;
        }
        
        .admin-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 2rem;
          flex-wrap: wrap;
          gap: 2rem;
        }
        
        .admin-title-section h1 {
          font-size: 2.5rem;
          color: var(--text-dark);
          margin-bottom: 0.5rem;
          display: flex;
          align-items: center;
        }
        
        .App.dark-mode .admin-title-section h1 {
          color: var(--text-light);
        }
        
        .admin-subtitle {
          color: var(--dark-gray);
          font-size: 1.1rem;
          max-width: 500px;
        }
        
        .App.dark-mode .admin-subtitle {
          color: rgba(255, 255, 255, 0.7);
        }
        
        .admin-stats {
          display: flex;
          gap: 1.5rem;
          flex-wrap: wrap;
        }
        
        .stat-card {
          background: var(--white);
          border-radius: 12px;
          padding: 1.5rem;
          min-width: 120px;
          text-align: center;
          box-shadow: var(--shadow);
          border: 1px solid var(--medium-gray);
        }
        
        .App.dark-mode .stat-card {
          background: var(--light-navy);
          border-color: rgba(255, 255, 255, 0.1);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }
        
        .stat-number {
          font-size: 2.5rem;
          font-weight: 800;
          color: var(--orange);
          line-height: 1;
          margin-bottom: 0.5rem;
        }
        
        .stat-label {
          font-size: 0.9rem;
          color: var(--dark-gray);
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .App.dark-mode .stat-label {
          color: rgba(255, 255, 255, 0.6);
        }
        
        .admin-action-bar {
          background: var(--white);
          border-radius: 15px;
          padding: 1.5rem;
          margin-bottom: 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1.5rem;
          box-shadow: var(--shadow);
          border: 1px solid var(--medium-gray);
        }
        
        .App.dark-mode .admin-action-bar {
          background: var(--light-navy);
          border-color: rgba(255, 255, 255, 0.1);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }
        
        .search-filter-section {
          display: flex;
          gap: 1rem;
          align-items: center;
          flex-wrap: wrap;
          flex: 1;
        }
        
        .search-box {
          position: relative;
          flex: 1;
          min-width: 250px;
        }
        
        .search-box input {
          width: 100%;
          padding: 0.8rem 1rem 0.8rem 2.5rem;
          border: 1px solid var(--medium-gray);
          border-radius: 8px;
          background: var(--light-gray);
          color: var(--text-dark);
          font-size: 0.95rem;
        }
        
        .App.dark-mode .search-box input {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(255, 255, 255, 0.1);
          color: var(--text-light);
        }
        
        .search-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--dark-gray);
        }
        
        .filter-select {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--text-dark);
        }
        
        .App.dark-mode .filter-select {
          color: var(--text-light);
        }
        
        .filter-select select {
          padding: 0.8rem;
          border: 1px solid var(--medium-gray);
          border-radius: 8px;
          background: var(--light-gray);
          color: var(--text-dark);
          font-size: 0.95rem;
          min-width: 150px;
        }
        
        .App.dark-mode .filter-select select {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(255, 255, 255, 0.1);
          color: var(--text-light);
        }
        
        .admin-form-card {
          background: var(--white);
          border-radius: 15px;
          padding: 2rem;
          margin-bottom: 2rem;
          box-shadow: var(--shadow);
          border: 1px solid var(--medium-gray);
        }
        
        .App.dark-mode .admin-form-card {
          background: var(--light-navy);
          border-color: rgba(255, 255, 255, 0.1);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }
        
        .form-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }
        
        .form-header h3 {
          font-size: 1.5rem;
          color: var(--text-dark);
          display: flex;
          align-items: center;
          gap: 10px;
        }
        
        .App.dark-mode .form-header h3 {
          color: var(--text-light);
        }
        
        .close-form-btn {
          background: transparent;
          border: none;
          font-size: 1.5rem;
          color: var(--dark-gray);
          cursor: pointer;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }
        
        .close-form-btn:hover {
          background: rgba(255, 62, 0, 0.1);
          color: var(--orange);
        }
        
        .form-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }
        
        .form-group.full-width {
          grid-column: 1 / -1;
        }
        
        .form-group label {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 0.5rem;
          font-weight: 600;
          color: var(--text-dark);
        }
        
        .App.dark-mode .form-group label {
          color: var(--text-light);
        }
        
        .form-group input,
        .form-group textarea,
        .form-group select {
          width: 100%;
          padding: 0.9rem;
          border: 1px solid var(--medium-gray);
          border-radius: 8px;
          background: var(--light-gray);
          color: var(--text-dark);
          font-size: 1rem;
          transition: var(--transition);
        }
        
        .App.dark-mode .form-group input,
        .App.dark-mode .form-group textarea,
        .App.dark-mode .form-group select {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(255, 255, 255, 0.1);
          color: var(--text-light);
        }
        
        .form-group input:focus,
        .form-group textarea:focus,
        .form-group select:focus {
          outline: none;
          border-color: var(--orange);
          box-shadow: 0 0 0 3px rgba(255, 62, 0, 0.1);
        }
        
        .form-group input.error,
        .form-group textarea.error {
          border-color: #f44336;
        }
        
        .error-message {
          color: #f44336;
          font-size: 0.85rem;
          margin-top: 0.5rem;
          display: flex;
          align-items: center;
          gap: 5px;
        }
        
        .rating-input {
          display: flex;
          gap: 1rem;
          align-items: center;
        }
        
        .rating-stars {
          display: flex;
          gap: 5px;
        }
        
        .star {
          font-size: 1.5rem;
          color: var(--medium-gray);
          cursor: pointer;
          transition: color 0.2s;
        }
        
        .star.active {
          color: #FFD700;
        }
        
        .star:hover {
          color: #FFD700;
        }
        
        .preview-container {
          margin-top: 1rem;
        }
        
        .preview-container p {
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
          color: var(--dark-gray);
        }
        
        .poster-preview {
          max-width: 200px;
          height: auto;
          border-radius: 8px;
          border: 1px solid var(--medium-gray);
        }
        
        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          font-weight: normal;
          user-select: none;
        }
        
        .checkbox-label input {
          display: none;
        }
        
        .checkmark {
          width: 20px;
          height: 20px;
          border: 2px solid var(--medium-gray);
          border-radius: 4px;
          display: inline-block;
          position: relative;
          transition: all 0.3s ease;
        }
        
        .checkbox-label input:checked + .checkmark {
          background: var(--orange);
          border-color: var(--orange);
        }
        
        .checkbox-label input:checked + .checkmark::after {
          content: '✓';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          color: white;
          font-size: 12px;
          font-weight: bold;
        }
        
        .form-actions {
          display: flex;
          gap: 1rem;
          margin-top: 2rem;
          padding-top: 1.5rem;
          border-top: 1px solid var(--medium-gray);
        }
        
        .spinner-small {
          width: 20px;
          height: 20px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top: 2px solid white;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin-right: 10px;
        }
        
        .movies-grid-section {
          margin-top: 3rem;
        }
        
        .no-results {
          text-align: center;
          padding: 4rem 2rem;
          background: var(--white);
          border-radius: 15px;
          border: 2px dashed var(--medium-gray);
        }
        
        .App.dark-mode .no-results {
          background: var(--light-navy);
          border-color: rgba(255, 255, 255, 0.1);
        }
        
        .quick-actions {
          margin-top: 3rem;
          padding-top: 2rem;
          border-top: 1px solid var(--medium-gray);
        }
        
        .quick-actions h3 {
          margin-bottom: 1.5rem;
          color: var(--text-dark);
        }
        
        .App.dark-mode .quick-actions h3 {
          color: var(--text-light);
        }
        
        .action-buttons {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        @media (max-width: 768px) {
          .admin-header {
            flex-direction: column;
          }
          
          .admin-stats {
            width: 100%;
            justify-content: center;
          }
          
          .admin-action-bar {
            flex-direction: column;
            align-items: stretch;
          }
          
          .search-filter-section {
            flex-direction: column;
            align-items: stretch;
          }
          
          .search-box {
            min-width: 100%;
          }
          
          .form-actions {
            flex-direction: column;
          }
          
          .action-buttons {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
};

export default MovieAdmin;