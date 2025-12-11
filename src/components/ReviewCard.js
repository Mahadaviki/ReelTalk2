import React from 'react';
import { FaStar, FaPlay } from 'react-icons/fa';

const ReviewCard = ({ movie, onTrailerClick }) => {
  return (
    <div className="review-card">
      <div className="review-header">
        <h3>{movie.title} ({movie.year})</h3>
        <div className="rating">
          <FaStar /> {movie.rating}/5.0
        </div>
      </div>
      <div className="genre-tags">
        {movie.genre.map((genre, index) => (
          <span key={index} className="genre-tag">{genre}</span>
        ))}
      </div>
      <p>{movie.review}</p>
      <button 
        className="button button-outline"
        onClick={() => onTrailerClick(movie)}
      >
        <FaPlay /> Watch Trailer
      </button>
    </div>
  );
};

export default ReviewCard;