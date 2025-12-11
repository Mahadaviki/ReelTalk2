import React, { useState } from 'react';
import { FaStar, FaPlay, FaInfoCircle, FaEdit, FaTrash } from 'react-icons/fa';

const MovieCard = ({ movie, onTrailerClick, onEditClick, onDeleteClick, isAdmin = false }) => {
  const [isDeleting, setIsDeleting] = useState(false);

  // Fallback image jika poster error
  const handleImageError = (e) => {
    e.target.src = 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=400&q=80';
  };

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete "${movie.title}"?`)) {
      setIsDeleting(true);
      try {
        await onDeleteClick(movie.id);
      } catch (error) {
        console.error('Error deleting movie:', error);
      } finally {
        setIsDeleting(false);
      }
    }
  };

  return (
    <div className="movie-card">
      <div className="movie-poster-container">
        <img 
          src={movie.poster} 
          alt={`Poster film ${movie.title}`} 
          className="movie-poster"
          onError={handleImageError}
          loading="lazy"
        />
        
        {/* Rating Badge */}
        <div className="movie-rating-badge">
          <FaStar /> {movie.rating}
        </div>

        {/* Admin Actions Overlay */}
        {isAdmin && (
          <div className="admin-actions-overlay">
            <button 
              className="admin-edit-btn"
              onClick={() => onEditClick(movie)}
              title="Edit Movie"
            >
              <FaEdit />
            </button>
            <button 
              className="admin-delete-btn"
              onClick={handleDelete}
              disabled={isDeleting}
              title="Delete Movie"
            >
              <FaTrash />
              {isDeleting && <span className="deleting-spinner"></span>}
            </button>
          </div>
        )}
      </div>
      
      <div className="movie-info">
        <div className="movie-header">
          <h3 className="movie-title">{movie.title}</h3>
          <span className="movie-year">({movie.year})</span>
        </div>
        
        <div className="movie-genres">
          {movie.genre && movie.genre.slice(0, 3).map((genre, index) => (
            <span key={index} className="genre-tag">{genre}</span>
          ))}
          {movie.recommended && (
            <span className="genre-tag" style={{ background: 'rgba(76, 175, 80, 0.1)', color: '#4CAF50' }}>
              Recommended
            </span>
          )}
        </div>
        
        <p className="movie-review">
          {movie.review?.substring(0, 120) || 'No review available'}...
        </p>
        
        {/* Action Buttons */}
        <div className="movie-actions">
          <button 
            className="trailer-btn"
            onClick={() => onTrailerClick(movie)}
          >
            <FaPlay /> Watch Trailer
          </button>
          {isAdmin ? (
            <button 
              className="details-btn"
              onClick={() => onEditClick(movie)}
            >
              <FaEdit /> Edit
            </button>
          ) : (
            <button className="details-btn">
              <FaInfoCircle /> Details
            </button>
          )}
        </div>
      </div>

      <style jsx>{`
        .admin-actions-overlay {
          position: absolute;
          top: 15px;
          left: 15px;
          display: flex;
          gap: 10px;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        
        .movie-card:hover .admin-actions-overlay {
          opacity: 1;
        }
        
        .admin-edit-btn, .admin-delete-btn {
          background: rgba(255, 255, 255, 0.9);
          border: none;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 1rem;
          transition: all 0.3s ease;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
        }
        
        .admin-edit-btn {
          color: #2196F3;
        }
        
        .admin-delete-btn {
          color: #f44336;
        }
        
        .admin-edit-btn:hover {
          background: #2196F3;
          color: white;
          transform: scale(1.1);
        }
        
        .admin-delete-btn:hover {
          background: #f44336;
          color: white;
          transform: scale(1.1);
        }
        
        .admin-delete-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        .deleting-spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top: 2px solid white;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin-left: 5px;
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default MovieCard;